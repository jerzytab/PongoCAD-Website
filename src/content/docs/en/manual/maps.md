---
title: Maps and plots
description: A map under the drawing, from a file, from QGIS or from the internet, and a plot found by its number.
---
{since:0.2}

## How it works

A map lies **under** the drawing, like an underlay. You can see it, snap to it and ask for the data of a plot, but not change it by accident. What you need in the drawing you take over as ordinary objects.

Everything is in the **Map** menu and in the panel opened by {MAP}. A tick on its list shows or hides a layer.

## The coordinate system

The program has to know where on Earth the drawing lies. {MAPSYSTEM} sets the system, for example UTM or the Polish PL-2000, and the unit of the drawing. Search by name, EPSG number or country.

- **An empty drawing** takes the system of the first map, and metres.
- **A finished drawing** needs the system chosen by you. Ask the surveyor or look at the description of the map. The program warns you when the objects lie outside the area of the chosen system.

{MAPSYSTEM} only tells in which system the drawing is and moves nothing. {MAPCONVERT} moves it to another one.

> Conversion between some old systems is accurate to about a metre. The program tells you after converting. This is not enough for surveying.

## A map from the internet

1. Type {MAPSERVICE}.
2. Choose a map from the list, or type the address of a WMS, WMTS or WFS service.
3. Press **Connect** and select the layers.

WMS and WMTS give pictures, such as aerial photos. WFS gives objects with data, which you can snap to and take over. The list has official maps of Poland; for other countries look for the address of a service on the website of the mapping office.

The map is downloaded for the place you look at, so there is none without the internet. If it covers the drawing, use **Fading...** in the panel. When there is a plus beside the number of objects, zoom in, because only some of them are shown.

The server sees your IP address and the places you look at, but not the drawing. The program connects only to servers that you allow. The terms of the service say whether the map may be printed and shared.

## A map from a file

{MAPADD} puts GeoPackage, SHP, GML and GeoJSON files under the drawing, and also a whole QGIS project with the order and colors of its layers. When a file has many layers, choose those you need.

A large file? First mark the project area with {MAPAREA}. Nothing outside it is read.

The drawing remembers only where the files are. Send it together with them, using {ETRANSMIT}.

## Data and taking over

- {MAPIDENTIFY} shows the data of the object you click, for example the number of a plot.
- {MAPTAKE} makes ordinary objects of those in a window, on a layer named as the map.
- The button **Take This Object into the Drawing** in the panel takes only that one.

Objects keep their data. What to do with it is in [Data of objects](doc:manual/data).

## Plots in Poland

{MAPPLOT} finds a plot in Poland by the name of its district and its number, for example `Krzewina 134`, or by its full identifier. **Add to the Drawing** draws its outline with the data, and **Only Show the Place** just moves the view there.

## Working with QGIS

{MAPEXPORT} saves the selected objects, or all that are seen, as a map. For QGIS choose **GeoPackage**. SHP cuts the names of fields to 10 characters, and GeoJSON is always in degrees.

- Closed lines become areas, and texts and blocks become points with data.
- Dimensions, tables and images are left out.
- An export replaces the whole file, so do not save over a map that you want to keep.

When somebody changes the file of a map in QGIS, PongoCAD asks whether to read it again as soon as you return to its window.

## Example: a house on a plot

1. Start a new drawing and add a map with the borders of plots, with {MAPADD} or {MAPSERVICE}.
2. Take your plot into the drawing with {MAPIDENTIFY} and the button in the panel.
3. Draw the building line with {OFFSET} from the border. When the unit is a metre, 4 metres is `4`.
4. Draw the building and dimension its distance from the border.
5. Make a sheet to scale, for example 1:500. The map is printed together with the drawing.

Such a drawing helps to plan, but does not replace a survey made for the project.
