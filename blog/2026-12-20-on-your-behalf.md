---
date: 2026-12-20
title: "What can an agent do with five minutes of access?"
description: "Alice wants a notebook to study Vienna’s vineyards. The five-minute token we tested would also let the agent read the password for an unrelated database."
image: "blog/images/2026-12-20-vienna-may.jpg"
tags: "earth-observation, delegated-access, kubernetes, token-exchange"
status: published
previous: "2026-11-08-on-your-behalf"
---

# What can an agent do with five minutes of access?

On Vienna’s 2019 map, a vineyard in Döbling occupies one parcel.
The 2020 map splits it into four. Together they cover
[the same 6.54 hectares](/blog/2026-12-19-vienna-parcels.html).

Alice wants an agent to set up a notebook so she can compare eight
years of maps and see how the parcel boundaries line up with the
fields in a satellite image.

We tested the proposed access on a demo Kubernetes cluster.
The agent would use a token to ask Kubernetes to start the notebook.
Ours lasted five minutes and carried just the role we’d selected.
Then we asked Kubernetes what else that token allowed.

The agent could **read the password for a database the notebook
would never use**.

We stopped at the permission check. We didn’t read the password
or deploy any software.

How much access did the agent actually need? For Alice’s colleague
Bob, the answer was simpler. He wanted to download three images
Alice had made from his satellite data.

## What Bob gets when Alice shares an image

On the demo, [Provider Datalab](https://provider-datalab.versioneer.at/latest/overview/)
manages a separate workspace for each team. Alice and Bob use
[workspaceR](https://workspace-r.versioneer.at/latest/workspace-management/)
to set up storage and share files. Alice also uses it to connect
to her virtual Kubernetes cluster, where she runs a satellite
imagery catalogue. The password we asked about connects that
catalogue to its database.

Bob keeps [three Sentinel-2 scenes of Vienna](https://browser.moregeo.it/external/ws-bob.lab.develop-v2.eoepca.org/api/public/catalog/vienna-s2l2a)
in a folder called `vienna-scenes/`. A [public export](https://workspace-r.versioneer.at/latest/workspace-management/#exports)
lets anyone read that folder without making the whole storage
bucket public.

Alice runs a batch task, a Job, in Kubernetes, that combines
the red, green and blue bands and masks cloudy pixels. She shares
the results with Bob. We tried the link to her 19 May image twice,
first as Bob and then as Eric.

Bob gets a GeoTIFF. Eric gets HTTP 403.

![Two views of the same Sentinel-2 scene over Vienna on 19 May 2026. Bob’s public overview is on the left. The reproduction of Alice’s RGB export on the right is darker.](/blog/images/2026-12-20-vienna-may.jpg "**Brightness and contrast adjusted.** Both views show the same scene. Bob’s catalogue supplies the preview on the left. To reproduce Alice’s RGB GeoTIFF on the right, we used gamma to brighten the midtones before adjusting contrast. [Compare the two views at full size](/blog/images/2026-12-20-vienna-may.jpg).")

We tested discovery and download separately. A [STAC record](https://stacspec.org/en/about/stac-spec/)
contains metadata such as where and when the satellite took the
image. It links to the actual files, called assets. An imagery
provider might let anyone search its catalogue while reserving
downloads for paying customers.

On the demo, both the catalogue and the file server check access
to Alice’s results. Signed in as Eric, we could find Bob’s three
scenes but none of Alice’s. Opening her collection by name returned
HTTP 404. We then tried the original file link from Bob’s search
result with Eric’s login. That’s where we got the 403.

If Alice made Bob a [workspace member](https://workspace-r.versioneer.at/latest/permissions/#workspace-roles),
he could also retrieve her storage keys and administer her cluster.
He only needs the images, so she creates a [private, read-only export](https://provider-datalab.versioneer.at/latest/how-to-guides/s3-exports/)
of the results folder. The platform administrator grants Bob access
to that export.

The administrator could give a whole research consortium the same
read access without adding anyone to Alice’s workspace. Researchers
could sign in with their university accounts if their institutions
are connected to the platform.

Eric’s 403 applies to Alice’s copy. We ran the
[image processing script](https://github.com/versioneer-tech/package-r/blob/vnext.1.5.0/scripts/sentinel_enhance.py)
on Bob’s public files. All three GeoTIFFs matched the checksums in
Alice’s private export. With the same inputs and script, Eric could
reproduce the May image byte for byte.

<details>
<summary>How we compared Bob’s and Eric’s downloads</summary>

Each scene in [Bob’s public collection](https://eoapi.develop-v2.eoepca.org/stac/collections/vienna-public)
has a STAC record called an Item. In the
[May Item](https://eoapi.develop-v2.eoepca.org/stac/collections/vienna-public/items/S2B_T33UXP_20260519T100022_L2A),
the links under `assets` lead back to Bob’s files. Alice’s collection,
`ws-alice.vienna-imagery`, uses the same scene IDs and links each one
to a single `rgb` file.

We checked the SHA-256 checksums of all twelve input rasters. For
each date, the script converts bands B04, B03 and B02 to surface
reflectance and adjusts the brightness and contrast. It uses the
cloud probabilities to mask pixels on the same 10-metre grid.

When S3 access is enabled, the same files and access rules apply
over HTTP and S3. Alice exports `s3://ws-alice/vienna-enhanced/`. Bob sees it as
`s3://vienna-imagery/` after he [signs in for export access](https://workspace-r.versioneer.at/latest/workspace-management/#private-export-login).

![Alice sets the export name to vienna-imagery, the source prefix to vienna-enhanced/ and the catalogue to catalog.parquet. The Public switch is off.](/blog/images/2026-12-20-vienna-export.png "In this workspaceR example, Alice selects the folder to share. The platform administrator grants access separately.")

The [file link in the catalogue](/blog/2026-09-09-stac-should-explain-data-access-without-guesswork.html)
matters here. When Bob opens it, packageR redirects him to a
presigned URL.
Had we sent Eric that temporary address, he might have been able
to use it until it expired.

| Request                 | Bob          | Eric     |
| ----------------------- | ------------ | -------- |
| List public scenes      | 3 Items      | 3 Items  |
| Open Alice’s collection | HTTP 200     | HTTP 404 |
| List its scenes         | 3 Items      | 0 Items  |
| Read the first 16 bytes | HTTP 206     | HTTP 403 |
| Download via S3         | File matched | HTTP 403 |

Both requests to list Alice’s scenes returned HTTP 200. In the
[catalogue browser](https://eoapi.develop-v2.eoepca.org/browser/),
the difference shows up in the result count. Bob’s S3 download
matched our local file. For Eric we sent a signed request directly
to the export because the login tool can stop his request before
it reaches S3.

</details>

## Where we’d run the notebook

For Bob, we could name the exact folder he needed to read. For the
agent, we had to decide where it could run software and what else
it could reach from there.

Alice wants to draw the 2026 parcel boundaries over Bob’s 14 August
image of Döbling. Both the image and the [parcel maps from Fields of the World](https://source.coop/ftw/harmonized-field-data/at)
are public. She’d also like to edit individual records later, so
she asks the agent to load the 2019–2026 maps into a database and
start a service for editing them.

Kubernetes groups applications and their settings into namespaces.
Alice’s administrator role covers her entire virtual cluster.
The platform operator manages the host cluster. Alice also has an
[access profile](https://provider-datalab.versioneer.at/latest/how-to-guides/vcluster-access/#roles-and-profiles)
called `demo` that grants the `edit` role in just one namespace.

We selected `demo` when we signed in as Alice, then
[exchanged her access token](https://workspace-r.versioneer.at/latest/workspace-tokens/#use-your-identity)
for one she could give the agent. Both tokens carried the same
role. We’d already narrowed the permissions at login. The exchange
gave us a separate five-minute token the agent couldn’t renew on its own.

With that token we could download the profile from the workspace
API. To get a database password from the same API we’d need
[permission to read PostgreSQL credentials](https://workspace-r.versioneer.at/latest/permissions/#credentials).

What we couldn’t tell from the token was **what else was already
in that namespace**. Its name appears twice in Alice’s configuration.
One entry grants `demo` permission to edit workloads there. The other
puts a [copy of the catalogue’s database credentials](https://provider-datalab.versioneer.at/latest/how-to-guides/connections/#bind-a-connection)
in the same namespace as a Kubernetes Secret.

The [edit role can read every Secret in its namespace](https://kubernetes.io/docs/reference/access-authn-authz/rbac/#user-facing-roles).
When we asked Kubernetes if our token allowed that read, the answer
was yes.

![Kubernetes allowed Job creation and Secret reads in stac-fastapi-pgstac. It denied both in vienna-rgb and denied creating ClusterRoles.](/blog/images/2026-12-20-stac-namespace-enforcement.svg "The token allowed access to Secrets in the catalogue’s namespace (stac-fastapi-pgstac). It couldn’t read the storage keys in the image processing namespace (vienna-rgb).")

We wouldn’t hand over that token. Even with two databases, the
agent could read both passwords if Alice put them in the same
namespace. We’d give the parcel service and notebook their own
[namespace and profile](https://workspace-r.versioneer.at/latest/workspace-management/#virtual-clusters)
and put only the connections they need there.

That limits which Secrets the role can read. The applications still
[share the workspace network](https://provider-datalab.versioneer.at/latest/overview/#membership-and-access).
For untrusted code, we’d use a separate workspace and verify network
isolation before running it.

<details>
<summary>How we checked the five-minute token</summary>

![Alice’s dashboard shows two profiles for vc0. The cluster-admin profile covers all namespaces. The demo profile grants edit in stac-fastapi-pgstac.](/blog/images/2026-12-20-workspace-credentials.png "Example dashboard. [View both profiles at full size](/blog/images/2026-12-20-workspace-credentials.png).")

The proposed notebook would use a service for editing the 42,434
parcel records. The existing database connection, `pg0`, belongs
to the satellite catalogue. Look for `stac-fastapi-pgstac` in the
two entries below.

```yaml
spec:
  vclusters:
    vc0:
      groups:
        - name: demo
          namespace: stac-fastapi-pgstac
          role: edit
      secretBindings:
        - name: pg0
          type: postgres
          target:
            name: managed-postgres
            namespace: stac-fastapi-pgstac
```

A trusted client requested the scope `ws-alice:vclusters_vc0_demo`
from Keycloak. We checked the signature, issuer, expiry and Alice’s
identity. The response contained no refresh token. These are the
two audiences and the only client role we found, with a placeholder
for Alice’s user ID.

```json
{
  "sub": "<alice-user-id>",
  "aud": ["workspace-api", "ws-alice"],
  "resource_access": {
    "ws-alice": {
      "roles": ["vclusters_vc0_demo"]
    }
  }
}
```

Both tokens identify Alice. The `sub` claim alone can’t tell you
whether Alice or the agent sent a request.

![Alice’s client checks the token before passing it to the agent. The workspace API and Kubernetes each check the token.](/blog/images/2026-12-20-stac-token-downscoping.svg "The token lasted 300 seconds. [See how the two services check access](/blog/images/2026-12-20-delegated-workspace-access.svg).")

The agent would receive only the [connection file and token](https://workspace-r.versioneer.at/latest/workspace-tokens/#headless-kubectl).
The file sets the cluster address and default namespace. It can’t
restrict an administrator token. Alice keeps her login, refresh
token and client secret. With both the agent’s token and the
client secret, a caller could
[request other roles Alice holds](https://provider-datalab.versioneer.at/latest/how-to-guides/authentication/#user-token-exchange).

We used the exchanged token for the [permission reviews behind kubectl auth can-i](https://kubernetes.io/docs/reference/access-authn-authz/authorization/#checking-api-access).
In addition to the results above, Kubernetes allowed creating
Deployments in `stac-fastapi-pgstac` and denied creating namespaces
and listing Pods in `kube-system`. [Admission policies](https://kubernetes.io/docs/reference/access-authn-authz/admission-controllers/)
could still reject a particular deployment.

</details>

## The upload at 09:06

Even with the permissions sorted out, we’d still have to decide
when to stop the notebook.

Suppose Alice submits her image processing Job at 09:01 with an
administrator token that expires at 09:05. At 09:06 the script is
ready to upload the May GeoTIFF. Can it still save the file?

Yes, as long as Alice’s storage keys still allow the write. Kubernetes
checked her token at 09:01. At 09:06 the storage service checks the
keys Alice gave the Job.

![Kubernetes checks Alice’s token when she submits the Job in vienna-rgb. The Job reads Bob’s public files and uses Alice’s bucket keys to write three GeoTIFFs and a catalogue.](/blog/images/2026-12-20-stac-export-access.svg)

Alice would need a fresh token to submit another Job. The one
already running has its own 20-minute [deadline](https://kubernetes.io/docs/concepts/workloads/controllers/job/#job-termination-and-cleanup).
A notebook server can keep running too, and a password copied
during those five minutes could work long afterwards.

<details>
<summary>How the Job writes the images</summary>

The Job reads Bob’s catalogue and rasters over HTTPS. Alice is a
member of Bob’s workspace on the demo, but the public links work
without her login or his storage keys. Alice mounts her own
[bucket configuration](https://workspace-r.versioneer.at/latest/workspace-management/#buckets-with-access-keys)
from a Secret in the `vienna-rgb` namespace.

We tested the upload locally with a stand-in for the destination
bucket. One existing object under `vienna-enhanced/` stopped the
script before the first write. With an empty destination it wrote
one `rgb.tif` per scene and uploaded `catalog.parquet` last.
That check prevents an accidental rerun. Storage policy determines
where the keys can write.

</details>

<details>
<summary>The February cloud mask</summary>

![Three processed Sentinel-2 views of Vienna. Pale gaps cover much of February. The Danube and fields are clear in May. The August view extends farther west.](/blog/images/2026-12-20-vienna-enhanced.jpg "We rendered these views from [Bob’s public scenes](https://ws-bob.lab.develop-v2.eoepca.org/api/public/catalog/vienna-s2l2a/items). February and May cover the same area. August covers a different tile. [View at full size](/blog/images/2026-12-20-vienna-enhanced.jpg). Contains modified Copernicus Sentinel data 2026.")

A quarter of the February image is blank. We checked for incomplete
downloads, but all four input files for each date were intact.
February and May each had 1,760 pixels with missing data. In
February another 1,097,844 pixels had a cloud probability of at
least 50%. In May none did. That accounts for every gap the script
left in both images.

</details>

## Back to the vineyard in Döbling

We’d bundled two jobs into “set up a notebook”. Alice can ask
the agent to write it before she decides where to run it.

> Write a notebook I can run on my laptop. Find parcel `4354875.0`
> on the 2019 map and compare its outline with the vineyards that
> overlap it in 2020. Then draw the 2026 vineyard boundaries over
> the August satellite image.

We merged the four 2020 parcels and compared the result with the
2019 outline.

Across 6.54 hectares, the two maps disagreed on less than one
square metre.

![The 2019 map shows a single vineyard in Döbling. In 2020 three internal lines split the same 6.54 hectares into four parcels.](/blog/images/2026-12-19-vienna-parcels-dobling.svg "We adapted the parcel outlines in both figures from Agrarmarkt Austria’s data via [Fields of the World](https://source.coop/ftw/harmonized-field-data/at), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).")

The brown patch in the middle of this close-up from Bob’s
14 August image is the same vineyard. The 2026 map still divides
it into four parcels. Can you spot the dividing lines on the left
before you look at the outlines on the right?

![Two views of Döbling on 14 August 2026. The brown field in the centre of the left image appears as four parcels when the yellow vineyard outlines are added on the right.](/blog/images/2026-12-20-dobling-vineyards.png "The yellow lines mark the 70 vineyard parcels that intersect this view. Each Sentinel-2 pixel spans 10 metres. [Compare both panels at full size](/blog/images/2026-12-20-dobling-vineyards.png). Contains modified Copernicus Sentinel data (2026).")

Alice can review the notebook and try it on her laptop before
deciding whether to install the editing service.

For that first request we’d send the agent two links, one to
[the Vienna parcel file (15 MiB)](https://raw.githubusercontent.com/versioneer-tech/package-r/eeeff27ac26151082054bb3bd04a2f6d3d2eab1a/tests/data/vienna-parcels/catalog.parquet)
and one to [Bob’s 14 August scene](https://ws-bob.lab.develop-v2.eoepca.org/api/public/catalog/vienna-s2l2a/items/S2B_T33UWP_20260814T095452_L2A).
Alice can keep the five-minute token to herself.

_Originally published 8 November 2026 on [Medium](https://medium.com/@stefan.achtsnit_41940/act-on-your-behalf-a-five-minute-token-for-a-stac-export-955d420c1fc4). We substantially revised this article on 20 December 2026 following the 1.0.0 releases of [Provider Datalab](https://github.com/versioneer-tech/provider-datalab/releases/tag/1.0.0) and [workspaceR](https://github.com/versioneer-tech/workspace-r/releases/tag/1.0.0)._
