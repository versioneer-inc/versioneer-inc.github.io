---
date: 2026-12-21
title: "Can we process 4,336 parcels faster without losing a pixel?"
description: "Our fastest reader got 35 parcels wrong. A second approach matched every count and sum in our Vienna test and cut median time from 4.20 to 0.39 seconds."
image: "blog/images/2026-12-21-parcel-overlap.png"
tags: "earth-observation, geospatial, benchmarking"
---

# Can we process 4,336 parcels faster without losing a pixel?

Our fastest program took a median of 0.28 seconds to process
4,336 parcels in Vienna. It got **35 wrong**.

You can spot one of the mistakes yourself. Count the dots inside
the small purple plot below.

![Six pixel centres in the purple parcel. A close-up of its western edge shows one centre inside the green parcel too.](/blog/images/2026-12-21-parcel-overlap.svg "Each square on the left spans 10 metres. On the right we’ve enlarged the overlap 40 times. The outlines come from the 2026 declarations.")

Our program found all six dots in the purple parcel when we
processed it on its own. With the green parcel in the same batch,
it found only five. Why should a neighbour change the answer?

Each dot marks the centre of a pixel in a satellite image. The circled
one sits inside **both** outlines. We wanted a separate average
for each parcel, so the reading belongs in both. If we were measuring
how much land the two parcels cover between them, we’d count the
overlap only once.

## What we asked the agent to improve

In [our earlier Vienna study](/blog/2026-12-19-vienna-parcels.html#five-satellite-views-of-one-field)
we used the red and near-infrared bands of five satellite images
to measure how green one field in Donaustadt looked from March to
July. A crop monitoring service repeats that calculation for
thousands of fields each time a new image arrives.

We asked a coding agent to try three ways to read one image.
Could we use less CPU time and still get the right answer for
every parcel? We chose the red band of the
[19 May 2026 Sentinel-2 image](/blog/2026-12-20-on-your-behalf.html#what-bob-gets-when-alice-shares-an-image).
Of the 5,817 parcels on Vienna’s 2026 map, 4,336 fit entirely inside it.

Before we started the timer, we worked out the answers a different
way. We tested each pixel centre directly against the parcel outlines.
For each parcel we counted the valid readings inside it and added
them up. Divide the sum by the count and you have the mean.
All three readers, including the original, had to match **both
numbers for every parcel**.

## How we lost a pixel

Our original reader fetched a rectangle around each parcel and
used its outline to decide which pixels to count. That meant
4,336 calls, often for the same part of town.

The image is already stored in blocks. Both alternatives we tried
with the agent read each block we needed just once, bringing us
down to **14 calls**. The two versions differed in how they shared
the readings among parcels.

The fastest version drew all the parcels in a block on one grid.
It gave each pixel a parcel number and added up the readings by
number. Where two outlines overlapped, the second parcel number
replaced the first.

We took just the two parcels in the picture and reversed the order.
The purple plot got its sixth reading back and the green one lost
it. The sum for the purple parcel (`105408526.0`) rose from 9,951
to 12,073. The difference, 2,122, is the reading at the circled dot.

Across the image, our check flagged [35 parcels](/experiments/vienna/differences.csv)
with 185 missing readings between them. One lost **all 68** of
its readings. We couldn’t simply reject every row with a count
of zero. For 93 other parcels, no pixel centres fell inside the
outline. We kept those rows with no mean to report.

For the next attempt we put overlapping outlines on separate layers,
like sheets of tracing paper. We still read each block once, but we
could count the same dot on both sheets. Now both parcels kept
their readings whichever one we drew first.

## Which version would we keep?

| Method                  | Median time | Median CPU time | Wrong parcels |
| ----------------------- | ----------- | --------------- | ------------- |
| One window per parcel   | 4.20 s      | 4.17 s          | 0             |
| One label per pixel     | 0.28 s      | 0.28 s          | 35            |
| Separate overlap layers | 0.39 s      | 0.38 s          | 0             |

In our [first six rounds](/experiments/vienna/runs.csv), separating
the overlaps added about **110 milliseconds** to the median time
for the whole image. All 35 errors disappeared. The layered reader
beat the original in every round and cut median CPU time by about
**3.8 seconds**.

We [ran all six rounds again](/experiments/vienna/replay.csv) on
the same machine with the same files. The original now took a median
of **8.22 seconds** and the layered version **0.57 seconds**.
Every output checksum matched the first test, including the 35 mistakes.

We’d try the layered reader on a full week of images. One surprise
was how much data came back from those 14 calls. Reading whole
blocks gave our program **6.69 MB** of pixel values, compared with
**2.75 MB** for the 4,336 small windows.

Those are bytes in memory from a local file. In the cloud we’d
measure how much data the storage service actually sends. We’d
time both versions from setup to delivery, check each against the
deadline and compare the bills for the whole job.
If the machines stay up all day anyway, saving a few seconds may
save no money at all.

<details>
<summary>How we checked the results and measured time</summary>

We projected the outlines into the image grid (EPSG:32633). We
counted a pixel for each parcel that contained its centre, excluded
the no-data value zero and summed the raw integers. We applied no
cloud filter or reflectance conversion because we wanted to test
the image reader. What those values tell us about the crops is a
separate question.

All three versions use GDAL via Rasterio to draw the shapes. A
separate calculation using Shapely tests each pixel centre against
the original projected outline. The reference totals are 409,393
contributions and a sum of 771,342,368. Those totals alone can hide
a mix-up between neighbours, so we required an exact match for each
parcel’s count and sum. We didn’t compare pixel coordinates across
the three readers. Different sets of pixels can give the same count
and sum.

We ran the three methods in all six possible orders. Each reopened
the file and ran in one process with one GDAL thread and a 16 MiB
GDAL block cache. We left the operating system cache warm.
The timer covers opening the image, building any spatial index,
grouping parcels, reading, computing both numbers and closing the
image. It excludes downloads, loading and projecting the parcels,
checking the results and the agent’s development time.

We compared three readers on one machine, running Linux on an
Intel Core Ultra 5 125U with Python 3.14.7. We didn’t compare agents.
The output checksum covers the count and sum for each parcel in
file order as pairs of little-endian 64-bit signed integers.

</details>

## Try it on the same parcels

Save the [Python script](/experiments/vienna/compare.py), its
[dependency lockfile](/experiments/vienna/compare.py.lock), the
[parcel file](https://raw.githubusercontent.com/versioneer-tech/package-r/e137fb5208a120451af37ac7ba4dd8512b48904c/tests/data/vienna-parcels/catalog.parquet)
and the [red band](https://ws-bob.lab.develop-v2.eoepca.org/api/public/share/vienna-s2l2a/S2B_T33UXP_20260519T100022_L2A/red.tif?presign&followRedirect)
in one directory. Keep the names `compare.py`, `compare.py.lock`,
`catalog.parquet` and `red.tif`. The script checks both data files
before it runs.

With Python 3.14 and [uv](https://docs.astral.sh/uv/), run this
command in that directory. Use new output filenames for each run.

```bash
uv run --frozen --script compare.py --differences changed.csv > times.csv
```

Look for the same 35 discrepancies in `changed.csv`. Parcel
`115991502.0` is the one that lost all 68 readings. In `times.csv`,
the `wrong_parcels` column should show zero for every `windows` and
`layers` run. Your timings will differ.

## What if a colleague tries a fourth approach?

The files above fit on a laptop. Suppose a colleague wants to try
a fourth reader on a year of imagery. Can they pick up where we
left off without downloading the whole archive?

We ran this comparison locally, outside the
[shared workspace we’re building at Versioneer](/#reproducibility).
In that workspace we’d like our colleague to be able to open the
run with the 35 errors, bring their own coding agent and test a
different approach against the same data and reference answers.

If you’d like to [test a change to your own code](/benchmarks.html#processing),
bring a case it has struggled with and the answer you expect.

We’re keeping the purple parcel. On its own or with its neighbour
in either order, it should give us **six readings adding up to 12,073**.

_Parcel outlines adapted from Agrarmarkt Austria via
[Fields of the World](https://source.coop/ftw/harmonized-field-data/at),
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
Contains modified Copernicus Sentinel data (2026) from the
[19 May scene](https://ws-bob.lab.develop-v2.eoepca.org/api/public/catalog/vienna-s2l2a/items/S2B_T33UXP_20260519T100022_L2A).
Vienna boundary from Stadt Wien – data.wien.gv.at, CC BY 4.0._
