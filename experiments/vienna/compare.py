# /// script
# requires-python = ">=3.14"
# dependencies = [
#   "numpy==2.5.5", "pyarrow==26.0.1", "pyproj==3.8.0",
#   "rasterio==1.5.2", "shapely==2.2.0",
# ]
# ///
"""Compare parcel statistics for the Vienna Sentinel-2 crop. Write CSV to stdout."""

import argparse
import csv
import hashlib
from itertools import permutations
from pathlib import Path
import sys
import time

import numpy as np
import pyarrow.parquet as pq
from pyproj import Transformer
import rasterio
from rasterio.features import geometry_mask, geometry_window, rasterize
import shapely


def check_file(name, expected):
    if hashlib.sha256(Path(name).read_bytes()).hexdigest() != expected:
        raise ValueError(f"Unexpected input: {name}")


def parcels(src):
    table = pq.read_table(
        "catalog.parquet",
        columns=["id", "geometry"],
        filters=[("collection", "=", "2026")],
    )
    project = Transformer.from_crs(4326, src.crs, always_xy=True)
    shapes = shapely.transform(
        shapely.from_wkb(table["geometry"].to_pylist()),
        project.transform,
        interleaved=False,
    )
    inside = shapely.covers(shapely.box(*src.bounds), shapes)
    return np.array(table["id"].to_pylist())[inside], shapes[inside]


def reference(src, shapes):
    """Test pixel centres directly, independently of GDAL's polygon rasterizer."""
    image = src.read(1)
    x = src.bounds.left + (np.arange(src.width) + 0.5) * src.res[0]
    y = src.bounds.top - (np.arange(src.height) + 0.5) * src.res[1]
    results = []
    for shape in shapes:
        left, bottom, right, top = shape.bounds
        rows, cols = np.ix_((y > bottom) & (y < top), (x > left) & (x < right))
        values = image[rows, cols]
        keep = shapely.contains_xy(shape, x[cols], y[rows])
        valid = values[keep & (values != src.nodata)]
        results.append((valid.size, valid.sum()))
    return np.array(results, dtype=np.int64)


def windows(src, shapes):
    results = []
    size = 0
    for shape in shapes:
        window = geometry_window(src, [shape])
        data = src.read(1, window=window)
        size += data.nbytes
        mask = geometry_mask(
            [shape], data.shape, src.window_transform(window), invert=True
        )
        valid = data[mask & (data != src.nodata)]
        results.append((valid.size, valid.sum()))
    return np.array(results, dtype=np.int64), len(shapes), size


def separate_overlaps(shapes, tree):
    """Give polygons with intersecting interiors different layers."""
    first, second = tree.query(shapes)
    unique = first < second
    first, second = first[unique], second[unique]
    overlap = shapely.relate_pattern(shapes[first], shapes[second], "T********")
    earlier = [[] for _ in shapes]
    for i, j in zip(first[overlap], second[overlap]):
        earlier[j].append(i)

    layers = np.zeros(len(shapes), dtype=int)
    for i, neighbours in enumerate(earlier):
        used = set(layers[neighbours])
        while layers[i] in used:
            layers[i] += 1
    return layers


def blocks(src, shapes, *, split):
    tree = shapely.STRtree(shapes)
    layers = (
        separate_overlaps(shapes, tree) if split else np.zeros(len(shapes), dtype=int)
    )
    totals = np.zeros((len(shapes) + 1, 2), dtype=np.int64)
    reads = size = 0
    for _, window in src.block_windows(1):
        ids = np.sort(tree.query(shapely.box(*src.window_bounds(window))))
        if not len(ids):
            continue
        data = src.read(1, window=window)
        reads += 1
        size += data.nbytes
        for layer in np.unique(layers[ids]):
            group = ids[layers[ids] == layer]
            labels = rasterize(
                [(shapes[i], i + 1) for i in group],
                out_shape=data.shape,
                transform=src.window_transform(window),
                dtype="int32",
            )
            valid = (labels != 0) & (data != src.nodata)
            np.add.at(totals[:, 0], labels[valid], 1)
            np.add.at(totals[:, 1], labels[valid], data[valid])
    return totals[1:], reads, size


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--differences", type=Path, help="Save first-round discrepancies as CSV"
    )
    args = parser.parse_args()
    check_file(
        "catalog.parquet",
        "113617618d6eb43ff1bdc5c06ed8bd2b12cfcab87e5f427cc98f0e38357cba37",
    )
    check_file(
        "red.tif", "d2d9c24cf4e3577db36d080e78f725bf352cc6b6cf5a3da97c6c59b553f8c932"
    )
    with rasterio.open("red.tif") as src:
        ids, shapes = parcels(src)
        if len(ids) != 4336 or len(set(ids)) != len(ids):
            raise ValueError("Unexpected parcel selection")
        expected = reference(src, shapes)

    writer = csv.writer(sys.stdout, lineterminator="\n")
    writer.writerow(
        [
            "round",
            "method",
            "seconds",
            "cpu_seconds",
            "reads",
            "array_bytes",
            "wrong_parcels",
            "pixels",
            "sum",
            "output_sha256",
        ]
    )
    failed = False
    differences = []
    for number, order in enumerate(permutations(("windows", "single", "layers")), 1):
        for method in order:
            start, cpu = time.perf_counter(), time.process_time()
            with rasterio.open("red.tif", sharing=False) as src:
                if method == "windows":
                    actual, reads, size = windows(src, shapes)
                else:
                    actual, reads, size = blocks(src, shapes, split=method == "layers")
            elapsed, used = time.perf_counter() - start, time.process_time() - cpu
            wrong = np.flatnonzero((actual != expected).any(axis=1))
            if number == 1:
                differences.extend(
                    (method, ids[i], *expected[i], *actual[i]) for i in wrong
                )
            if method != "single" and len(wrong):
                failed = True
            digest = hashlib.sha256(actual.astype("<i8").tobytes()).hexdigest()
            writer.writerow(
                [
                    number,
                    method,
                    f"{elapsed:.6f}",
                    f"{used:.6f}",
                    reads,
                    size,
                    len(wrong),
                    *actual.sum(axis=0),
                    digest,
                ]
            )
            sys.stdout.flush()
    if args.differences:
        with args.differences.open("x", newline="") as out:
            report = csv.writer(out, lineterminator="\n")
            report.writerow(
                [
                    "method",
                    "parcel_id",
                    "expected_count",
                    "expected_sum",
                    "count",
                    "sum",
                ]
            )
            report.writerows(differences)
    if failed:
        raise ValueError("A retained method failed the parcel checks")


if __name__ == "__main__":
    with rasterio.Env(GDAL_CACHEMAX=16 * 1024**2, GDAL_NUM_THREADS="1"):
        main()
