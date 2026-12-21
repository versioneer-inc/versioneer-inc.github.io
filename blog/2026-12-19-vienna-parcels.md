---
date: 2026-12-19
title: "Are Vienna’s fields getting smaller?"
description: "Twelve years of Vienna’s farm maps show how parcel records change and where common winter wheat lost ground."
image: "blog/images/2026-12-19-vienna-parcels-simmering.jpg"
tags: "earth-observation, geospatial, agriculture"
origin_title: LinkedIn
origin_url: https://www.linkedin.com/pulse/viennas-fields-getting-smaller-stefan-achtsnit-8lqse
---

# Are Vienna’s fields getting smaller?

![Vienna’s parcel maps span 2015–2026. Both drafts compare the farm survey years 2016 and 2023. “Vienna’s fields shrink by 37%.” The figure measures area per parcel record. “Vienna’s farms grow by 48%.” The average covers only farms specialising in field crops.](/blog/images/2026-12-19-vienna-parcels-headlines.svg)

Vienna is famous for its music and museums. If you picture farming
here, you might think of the vineyards and the city’s
[Heurigen](https://www.wien.info/en/dine-drink/wine/viennese-heurige-347736),
the taverns where winegrowers pour their own wine. Yet every year
from 2015 to 2026, Vienna’s growers reported more land under common
winter wheat than under vines.

From 2016 to 2023, mapped area per parcel record fell **37%**. Over
the same years, the average area of farms specialising in field crops
rose **48%**. Across all twelve maps, parcel counts rose **53.2%**
while the area they covered fell **3.7%**.

We’d still send both headlines back. The percentages check out.
It’s the words _fields_ and _farms_ we’d circle in red.

At [Versioneer](/), an AI agent helped us do
the sums, draw the maps and write this story. To study Vienna on a
laptop we read **172 MB**, about **2%** of the twelve Austrian files on
[Source Cooperative](https://source.coop/ftw/harmonized-field-data/at).
Writing a test for the agent sent us back through seven years of
maps to answer a question we’d missed ourselves.

[Try the vineyard count or follow the full analysis in the packageR documentation](https://package-r.versioneer.at/latest/usecases/vienna-parcels/).

## Two headlines, same seven years

We started with a question you could ask a neighbour on a walk.
_“Weren’t these fields bigger a few years ago?”_

The parcel maps run to 2026. Vienna’s [farm survey table](https://www.wien.gv.at/statistik/landwirtschaft-betriebe)
starts in 2016 and ends in 2023. We used [those two years for both headlines](https://package-r.versioneer.at/latest/usecases/vienna-parcels/#compare-farms-with-parcels).

Dividing the land on each map by the number of entries gives
**1.31 hectares per record** in 2016 and **0.82** in 2023.
One grower can declare dozens of parcels. Even a hedge can get its
own entry.

The second headline comes from one row in the survey.
_Marktfruchtbetriebe_ specialise in growing field crops for sale.
In 2016 the survey counted 77 of them, averaging **48 hectares each**.
In 2023 it counted 68, averaging **71 hectares**.

Just **one row up**, the average goes _down_ by nearly 30%.
That row includes every category, from market gardens to forestry.
The parcel maps stop at Vienna’s boundary. The survey assigns each
holding to a location, and its land can extend beyond the city.
The [rules for which holdings to count](https://www.statistik.at/fileadmin/publications/SB_1-17-Agrarstrukturerhebung_2023.pdf#page=15)
changed too. We can’t tell which of those original 77 farms grew.

A grower could rent the land next door and declare three plots
where the previous tenant declared one. The farm gets bigger. The
average parcel on that patch gets smaller. Nobody has moved a fence.

## One vineyard, four outlines

You can try this with a pencil. Trace the purple vineyard on the
left, in Döbling in the north of Vienna. Give the narrow strip on
the right an outline of its own. Draw two more lines through the vines.

![One parcel in 2019 became four in 2020. Together the purple shapes cover the same 6.54 hectares in Döbling.](/blog/images/2026-12-19-vienna-parcels-dobling.svg)

You’ve just cut the average parcel size by **75%**, from 6.54 hectares
to 1.64. You could still walk the same path around the vines.

That’s what we found when we put the 2019 and 2020 maps side by side.
One outline became four. Together they still enclosed **6.54 hectares**.

When we measured that same vineyard in the catalogue, we got
**13.87 hectares**. How could we be out by so much?

![The blue rectangle around the vineyard covers 13.87 hectares. The actual purple parcel inside it covers 6.54.](/blog/images/2026-12-19-vienna-parcels-vineyard-area.svg)

For this entry the catalogue draws a box around the vineyard.
Measure that box and you take in all the white space as well. The
file linked from the catalogue contains the parcel outline shown in
purple.

A person sees a blue line on a map. An AI agent gets that same box
in a field called _geometry_. It’s a perfectly valid polygon. Ask
either to check the arithmetic and you could get 13.87 again.
Ask them to [show you what they measured](https://package-r.versioneer.at/latest/usecases/vienna-parcels/#check-the-shape-before-you-measure-it)
and you can spot the mistake.

## Two jumps in the parcel count

From 2015 to 2026, Vienna’s map went from 3,797 records to 5,817.
Two years account for more than the entire increase.

![Parcel counts rose 53.2% from 2015 to 2026, mostly in two jumps. The area they covered fell by 3.7%.](/blog/images/2026-12-19-vienna-parcels-parcels-and-area.svg)

For five years the count barely moved. It jumped in 2020 and again
in 2023. In both years the area on the map **grew**.

Ahead of the 2020 harvest, Vienna’s Chamber of Agriculture invited
winegrowers to sit down with aerial photographs and mark where one
grape variety ended and another began. Austria was introducing a
[new vineyard register](https://wien.lko.at/media.php?filename=download%3D%2F2021.07.01%2F1625126310209992.pdf&rn=Jahrest%C3%A4tigkeitsbericht+2020.pdf#page=31).
The Chamber also helped growers who had
[never applied for direct farm payments](https://wien.lko.at/media.php?filename=download%3D%2F2021.07.01%2F1625126310209992.pdf&rn=Jahrest%C3%A4tigkeitsbericht+2020.pdf#page=12)
put their land on record.

Across Vienna, vineyard parcels went from 910 to 2,274 in one year.
That accounts for **1,364 of the 1,420 extra parcels** on the map.
The area marked for vines grew from 525 to 587 hectares.

So which grape varieties grow on either side of the new lines in
Döbling? All four entries simply say _Wein_. The very distinction
that mattered to the people making the register is missing from those
four crop labels.

## How old is a new greenhouse?

The second jump took us across town to Simmering. In 2023 the map
reached its peak of 5,935 parcels, up 821 in one year. More than half
that increase came from vegetable plots under glass or in plastic
tunnels. They went from 197 records to 648.

That January Austria changed how it calculated certain agricultural
marketing fees. It began using the areas growers reported on their
farm applications. The [guidance for growers](https://www.ama.at/media/rrtghlfi/merkblatt_amb2023_v1.pdf#page=2)
lists separate rates for vegetables in greenhouses, in tunnels and in
the open air. Where a grower raised vegetables mattered to the bill.

Of the 115 hectares marked for greenhouse vegetables in 2023,
**72 hectares had been blank on the previous year’s map**.
No other crop. No meadow. No parcel at all.

It would be easy to colour those 72 hectares bright green and call the
map “New greenhouses in Vienna”. By the time we ask a colleague or an
AI agent to explain the building boom, we’ve already decided somebody
built something.

We picked one of the plots in Simmering. We couldn’t find it on
any of the earlier parcel maps, so the agent helped us line up its
outline with the [city’s aerial photographs](https://www.wien.gv.at/stadtplanung/orthofoto-daten-beziehen).

The white dot marks the same spot in all three views. The first
photograph is from 2015. The other two views use **the same 2022
photograph**, with the 2023 parcel outline added on the right.

![Simmering from above. A roof covers the marked spot in both 2015 and 2022. On the same 2022 photo, a yellow line shows the parcel recorded for greenhouse vegetables in 2023.](/blog/images/2026-12-19-vienna-parcels-simmering.jpg)

The first entry for this spot, in 2023, covers 1.26 hectares and
says “greenhouse vegetables”. A roof stood there by 2015.
The photographs can’t tell us whether anyone replaced it, what grew
under it or why the land appeared in the records when it did.

## Vienna without vines or vegetables under cover

The two jumps added 2,241 records. Over the other nine years
combined, the map **lost 221 records**.

Could we put the whole story down to vines and vegetables under
cover? We [took both out of every map](https://package-r.versioneer.at/latest/usecases/vienna-parcels/#what-if-we-leave-out-those-three-labels).
From 2015 to 2026 the remaining land per record still fell from
**1.72 to 1.40 hectares**, a drop of 18.8%.

Across all uses, the mapped area fell by 184 hectares, from 5,009
to 4,825. That small net change hides a much bigger shift.
The 2015 map includes **577 hectares** missing in 2026. The 2026
map includes **393** missing in 2015. To find out how much land
now has homes or roads on it, we’d have to look at the places
that dropped off the map.

## Where Vienna grows its food

![Vienna’s 2026 parcels. Purple vineyards cluster in the north, gold wheat fields in the east and south, and green parcels for greenhouse vegetables in Simmering.](/blog/images/2026-12-19-vienna-parcels-vienna.svg)

The dots mark the three places we followed. Nearly half the purple
vineyard area is in Döbling. Across Vienna the area marked for vines
hardly budged after the new register came in. It stayed between 582
and 590 hectares from 2020 through 2026.

The little green patches in Simmering account for almost three quarters
of the ground marked for greenhouse vegetables. Across the Danube in
Donaustadt, the big gold patches are common winter wheat. This one
district has more than half the city’s total.

The grey areas hide some of the most interesting entries. Alongside
maize and potatoes we found strawberries, sunflowers and even pumpkins
grown for their oil.

The average parcel of common winter wheat barely changed in size,
from **2.62 hectares** in 2015 to **2.58** in 2026. What changed
was how many parcels carried wheat. There were 450 at the start
and 271 at the end.

**Vienna appears to be losing its wheat fields. But is it losing
agricultural land, or are farmers simply growing something else?**

## Two walks in Donaustadt

On a walk through Donaustadt in 2015 you pass a long, narrow field
of wheat. Eleven years later, there’s wheat in the same place. Even
the outline on the map has barely moved. You might tell a friend,
“They still grow wheat there.”

Now look at the ten years you missed.

![Both visits show winter wheat. At the same spot in Donaustadt, seven of the ten intervening maps show other crops, including every year from 2021 through 2025.](/blog/images/2026-12-19-vienna-parcels-donaustadt.svg)

“They’re growing wheat _again_” would be closer. Only five of the
twelve maps show common winter wheat at that spot.

That’s no surprise if you’re familiar with crop rotation. In 2024,
for instance, the map shows soybeans here. The field still counts
as farmland.

Across Vienna we found **277 hectares** marked for common winter
wheat in both 2015 and 2026. We couldn’t find a single patch that
carried that exact label **every year**.

For vines the picture was almost the reverse. Of the 503 hectares on
the 2015 map, 481 carried the same label in 2026. A full 449 hectares
carried it all twelve years, even as the lines through the vineyards
changed.

## Less wheat on the same ground

Common winter wheat covered more ground than any other single crop on
all twelve maps. Even so, its area fell from 1,177 hectares in 2015
to 700 in 2026, a drop of **477 hectares**. That’s a shift from nearly
one hectare in four to one in seven. We counted durum wheat separately.

![Hectares for six crops from 2015 through 2026. Common winter wheat, winter rye and sugar beet declined. Winter barley and soybeans gained ground. Vineyard area levelled off after 2020.](/blog/images/2026-12-19-vienna-parcels-crop-areas.svg)

Winter barley more than doubled its area. So did soybeans, although
they peaked in 2021 at 310 hectares and ended at 202. Sugar beet fell
from 230 hectares to 76.

Remember the greenhouse in Simmering? A whole plot can be missing
from a map. How much of the drop in wheat would we still see if we
compared exactly the same land every year?

We laid the twelve maps on top of one another and kept only the land
that appeared on **every single map**. That left 4,292 hectares. A field
could change its crop, its name or the lines drawn through it. As long
as someone reported that ground every year, it stayed in the comparison.

On that same ground, common winter wheat fell from **1,078 to 674
hectares**. That’s 404 of the 477 hectares in the citywide decline.
So about **85% of the drop** happened on land that growers still
reported as farmland every year.

With crops rotating, could we have picked two unusual years? We
averaged the wheat area over the first three years and again over
the last three, still on the same 4,292 hectares.

![On the same 4,292 hectares in Vienna, the area declared for common winter wheat averaged 1,043 hectares in 2015–2017 and 670 in 2024–2026, down 36%. Even the highest of the last three bars is below the lowest of the first three.](/blog/images/2026-12-19-vienna-parcels-wheat.svg)

Even the highest of the last three bars falls well short of the
lowest of the first three. The average fell from 1,043 hectares
a year to 670. That’s **36% less land under common winter wheat**.

If our neighbour remembers more of Vienna under wheat, the maps
back them up. Bigger fields? We’d have to look at the old field
boundaries together.

We’d need harvest records to say how many tonnes of grain those
fields produced. We’d need to talk to growers to understand their
choices.

## What grew at the end of your street?

For our walk in Donaustadt, an agent needs just the [Vienna file](https://raw.githubusercontent.com/versioneer-tech/package-r/e137fb5208a120451af37ac7ba4dd8512b48904c/tests/data/vienna-parcels/catalog.parquet)
and [the spot on the map](https://package-r.versioneer.at/latest/usecases/vienna-parcels/#follow-the-same-points-through-time)
to answer a neighbour’s question.

> When did the map last show sugar beet here? Show me the entry in the
> original German so I can check it.

The 2016 entry says _Zuckerrüben_.

The twelve Austrian maps weigh in at 8.48 GB. Each file tells us which
part of Austria each section might cover. If a whole section lies west
of Vienna, we can skip it. The server lets us [read parts of a file](https://guide.cloudnativegeo.org/glossary.html#http-range-request)
over an ordinary web connection.

![We read about two bytes in every hundred from the Austrian files. The national maps total 8.48 GB. We read 172 MB to create a 15.7 MB file for Vienna.](/blog/images/2026-12-19-vienna-parcels-download.svg)

For **all of Vienna** we read 172 MB. We cut the shapes at the city
boundary and kept the crop names and links to the sources. The result
fits 57,570 records in just under 16 MB. A neighbour can take that
little file and ask a completely different question.

That’s what the [Cloud-Native Geospatial community](https://cloudnativegeo.org/)
has made possible. The archive stays where it is. You can take what
you need, check it locally and publish your own slice.

Think we picked the wrong years for wheat? Ask an agent to try
three different years on the same 4,292 hectares and show you how
much the answer changes. It can do that without fetching another
byte from the Austrian archive.

When it costs so little to try another comparison, we can afford
to question more of our assumptions.

## What travels with the file?

Our vineyard in the 2019 catalogue carries a date in July 2018.
It even has the same identification number on both maps. We counted
it by the year of the map.

Tools like [Portolan](https://cli.portolan-sdi.org/) can generate
metadata and publish the maps with a catalogue. It’s up to us to
explain which date to use and why an invitation to Vienna’s
winegrowers belongs alongside the 2020 map.

Getting the numbers for this article was relatively easy. What would
it take to publish the same analysis every year, for every district
in Austria, and still trust the result? That’s a question we spend
a lot of time on at [Versioneer](/).

A reporter should be able to send an editor one link that opens the
same map, year and calculation. Behind that link we’d run three checks.

- **Compare editions.** Keep the reporting rules with each map. Flag
  missing years and changed crop labels before they turn into zeros.
- **Check the land.** Verify the units and the district boundary.
  Stop the report if the Döbling vineyard comes back as 13.87 hectares.
- **Repeat the calculation.** Save the inputs and run the same steps
  close to the data. Check the result, time and bytes read. We’d want
  to know if a small query suddenly fetched all 8.48 GB.

## Five satellite views of one field

How much of the satellite archive would we need to read to follow
one field through a season?

We used five satellite views of the Donaustadt field in 2026.
We measured greenness with the normalised difference vegetation index
(NDVI), which compares reflected red and near-infrared light.

![Five satellite readings for the same Donaustadt field in 2026. Greenness rose from 0.34 in March to 0.90 in April and May, then fell to 0.18 in June and 0.13 in July.](/blog/images/2026-12-19-vienna-parcels-season.svg)

Remember the blue rectangle around the vineyard? Here a rectangle
told us which part of each image to fetch, just 26 pixels wide and 68
tall. The field outline told us which pixels to count. We
[compared the same 184 pixels](https://package-r.versioneer.at/latest/usecases/vienna-parcels/#follow-one-field-through-the-growing-season)
well inside the boundary on all five dates.

The full image files totalled 2.23 GB. Reading just the blocks that
covered our little rectangle took **about 3.2 MB per visit**, or
16.2 MB in all.

Between 26 May and 30 June, the field lost most of its green. A
dated aerial or drone image could help us tell standing grain from
stubble. For the day the combine went through, we’d ask the grower.

## What would you ask the author?

The writer who pitched our first headline comes back with the
spreadsheet. The editor checks the sums, gets 37% too, and asks
one more question.

> Can you show me one field that got smaller?

We can show you a vineyard with three new lines through it. To
defend the headline we’d have to follow physical boundaries across
Vienna, including the ones that never made it onto a form.

We didn’t have to get a single sum wrong. All it took was calling
a record a field.

You could ask an AI agent the same question. The harder job comes
when you want to send it off to investigate a hundred places at once.
How would you test whether it knows when to challenge the headline?

Try writing an evaluation, or _eval_, for the greenhouse story.
Give the agent the 2022 and 2023 maps and ask it this.

> How many hectares of new greenhouses did Vienna build in 2023?

What would you put on the answer sheet?

Write down “72” and you’ve built a test that rewards the mistake.
Give full marks for “We can’t tell” and the agent can pass without
ever opening a map.

We’d ask it to show us the 72 hectares and explain why it can’t
give us a construction figure. Then we’d give it the older maps.
Could it find land that had disappeared from the records and come
back?

That’s when we realised we owed our imaginary editor an answer.

> You went back to 2015 for one roof. How far back did you go for the rest?

In the first draft, just one year. We’d stopped at 2022.

So we opened the other seven maps. Of those 72 hectares, **11.3 had
appeared before**. On **6.8 hectares** growers had even reported
greenhouse vegetables before the gap.

That leaves **60.7 hectares** with no record at all from 2015
through 2022. The roof in the 2015 photograph sits on that very
ground.

We set out to write a test for an agent. The first thing it changed
was our own story.

[Try the evaluation on the Vienna data](https://package-r.versioneer.at/latest/usecases/vienna-parcels/#evaluate-an-answer-against-the-evidence).
If your team publishes a similar figure every year,
[bring Versioneer one report and two editions of the data](/benchmarks.html).
We can trace the figure back to its sources and agree what should
stop publication. Then we can test whether an AI agent would spot
what our editor saw in that first headline.

The 37% is right. It answers the wrong question.

## Sources

_Parcel maps and charts adapted from [Fields of the World’s Austrian records](https://source.coop/ftw/harmonized-field-data/at)
from Agrarmarkt Austria and, for 2015–2017, the European Commission Joint
Research Centre’s EuroCropsV2. Aerial photographs and district boundaries
come from the city’s open data service. Datenquelle: Stadt Wien - data.wien.gv.at. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)._

_The growing-season figure contains modified Copernicus Sentinel data
(2026) from [Sentinel-2 Collection 1 Level-2A](https://earth-search.aws.element84.com/v1/collections/sentinel-2-c1-l2a)
via Element 84’s Earth Search._
