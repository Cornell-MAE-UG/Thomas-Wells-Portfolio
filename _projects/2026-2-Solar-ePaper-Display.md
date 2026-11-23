---
layout: project
title: Solar-Powered ePaper Display
description: Housing design for a low-power, solar-charged ePaper display
technologies: [SolidWorks, Master Modeling, FDM 3D Printing, Tolerance Analysis]
image: /assets/images/ePaper Display/Full Render.png
---
{% comment %}
  TODO: swap `image:` above for the shelf photo once it's uploaded.
{% endcomment %}

My second project during my summer 2026 internship at PA Consulting was DINO, an internal project to create a sustainable, low-power ePaper display. Charged by a pair of solar cells, it displays the guest Wi-Fi password along with the room's temperature, light level, and humidity. I worked closely with Nathaniel Su, the electrical engineer on this project and a fellow Cornell intern. I was responsible for the mechanical and industrial design of the housing, but I was heavily involved in the design of the PCB and also helped support other parts of the project.

I started supporting DINO partway through the summer. The initial design phase lasted two and a half weeks, and I spent the remainder of the summer iterating on and refining the design.

<p><strong>Requirements </strong></p>

![DINO CAD render]({{ "/assets/images/ePaper Display/Full Render.png" | relative_url }}){: .inline-image-r}

The mechanical requirements for the housing were:
- Readable from 3-4 feet away
- Supports the PCB and solar panels
- Adjustable mounting options for both walls and desks
- Looks good

On top of these, the housing had to work around the electronics, which ended up driving many of the decisions that followed.

<p><strong>Early Concepts </strong></p>

I started with concept sketches exploring the overall form: folding and portable layouts, a display that rotates around its base, and flexible stands for angle control. Pretty much nothing was off the table during this time, and we eventually settled on a foldable design that allowed the display to be mounted in a variety of configurations.

![Angled stand with the solar panel behind the screen]({{ "/assets/images/ePaper Display/Concept 1.jpeg" | relative_url }})
![Flexible stand for angle control]({{ "/assets/images/ePaper Display/Concept 2.jpeg" | relative_url }})
![Display that rotates around its base]({{ "/assets/images/ePaper Display/Concept 3.jpeg" | relative_url }})
![Folding, portable layout]({{ "/assets/images/ePaper Display/Concept 4.jpeg" | relative_url }})
![Early notes: fall safety and mounting]({{ "/assets/images/ePaper Display/Concept 5.jpeg" | relative_url }})
{: .image-gallery}

A foldable design needs a hinge between the solar panel and the display, and my first idea was a ratcheting mechanism like the hooks on a lawn chair. As it turned out, the electronics would decide how the two halves came together.

<p><strong>Designing Around the Electronics </strong></p>

I really enjoyed this project because much of the work lay at the boundary between mechanical and electrical design. Most of my projects up to this point had focused on just the mechanical side, so this was a breath of fresh air.

One of the key decisions I made was selecting the solar cells. I compared over two dozen amorphous and monocrystalline cells on power density and estimated energy collected per week, balancing low-light efficiency, normal-light efficiency, and overall footprint. The final design uses a pair of monocrystalline ANYSOLAR SM401K08TF cells due to their high power density in a compact footprint. Their size, in turn, set the size of the solar panel housing.

![Solar cell comparison]({{ "/assets/images/ePaper Display/Solar Cell Comparison.png" | relative_url }}){: .center-image}

Another element I had a large part in was the design of the PCB outline. Since one of the objectives was to make the product as sleek as possible, Nathaniel and I needed to work together to ensure the final design worked for both the housing and the board.

For my initial draft of the board layout, I had not yet finalized the hinge and was still planning on the ratcheting mechanism. After sharing the draft with Nathaniel, I received good feedback that it would leave too little room for the components that had to sit on the board edge.

![Initial PCB outline draft]({{ "/assets/images/ePaper Display/Initial PCB Draft.png" | relative_url }}){: .center-image}

With this feedback, I scrapped the ratcheting hinge and explored other options, including laptop hinges and off-the-shelf friction hinges. I eventually landed on spring pins. They're low profile and cheap, although they will eventually wear out.

![Off-the-shelf laptop hinge]({{ "/assets/images/ePaper Display/Stock laptop hinge.jpg" | relative_url }})
![Taking apart a laptop stand hinge]({{ "/assets/images/ePaper Display/Laptop Stand Hinge Dissassembly.jpg" | relative_url }})
![Hinge concept sketches]({{ "/assets/images/ePaper Display/Hinge Concept 1.jpeg" | relative_url }})
![Hinge concept sketches, continued]({{ "/assets/images/ePaper Display/Hinge Concept 2.jpeg" | relative_url }})
![Friction hinge concept]({{ "/assets/images/ePaper Display/Friction Hinge Concept Sketch.jpeg" | relative_url }})
![Final design: spring pin hinge, section view]({{ "/assets/images/ePaper Display/Hinge Section View.png" | relative_url }})
{: .image-gallery}

With the hinge locked in, the final PCB outline was far more flexible in where components could go. In the end, key features of the outline included:
- Locating holes
- The bend radius of the screen's ribbon cable
- A keep-out zone around the Wi-Fi module
- Cable routing from the solar panels
- USB-C connector, SD card slot, and push button positions

![Final PCB]({{ "/assets/images/ePaper Display/Final PCB.png" | relative_url }})
![PCB fit in the housing]({{ "/assets/images/ePaper Display/PCB In Housing.png" | relative_url }})
{: .image-row}

The board also had to fit the housing reliably. Using a template and slide deck I found in PA's training material, I performed a tolerance stack-up analysis on the PCB's mounting holes and the housing's locating pins. The results showed a high likelihood of the parts not fitting, so I reduced the nominal diameter of the mounting pins, which lowered the total defect rate to a satisfactory level. When the PCBs arrived, the fit check was good.

![Tolerance stack-up analysis]({{ "/assets/images/ePaper Display/Tolerance Template Screenshot.png" | relative_url }}){: .center-image}

<p><strong>Wire Pathing </strong></p>

Another challenge driven by the electronics was connecting the solar panels to the PCB. Since the solar panels and PCB were mounted in separate compartments, it was difficult to route the wires between them without the wires ever leaving the housing. To get them across the fold, I added a hollow two-piece central hinge with male and female halves that snap together. This additional dummy hinge serves as a pass-through for the wires while still looking sleek from the outside.

![Wire pass-through hinge sketch]({{ "/assets/images/ePaper Display/Wire Hinge Sketch.jpg" | relative_url }})
![Printed two-piece wire hinge]({{ "/assets/images/ePaper Display/Wire Hinge Print.jpg" | relative_url }})
![Wires routed through the hinge into the housing]({{ "/assets/images/ePaper Display/Internal no PCB.jpeg" | relative_url }})
{: .image-row}

<p><strong>Master Modeling </strong></p>

I used this project as an opportunity to teach myself master modeling, and it was a great success. Together with equation-driven features, like global variables for the spring pin slot and insert hole diameters, it made iterating on multiple parts much quicker and easier. That mattered on a project where the board and hinge kept changing underneath the housing. I learned a lot along the way about dependencies and relationships between parts.

![Master model sketches]({{ "/assets/images/ePaper Display/Master Sketches.png" | relative_url }})
![Master model reference planes]({{ "/assets/images/ePaper Display/Master Planes.png" | relative_url }})
![Global variables driving shared dimensions]({{ "/assets/images/ePaper Display/Global Variables.png" | relative_url }})
{: .image-gallery}

<p><strong>Housing Design </strong></p>

The electronics show up in the final housing too. The PCB housing frames the ePaper screen and includes openings for the light and temperature sensors, ports for the SD card and USB-C, a reset pin hole, and the buttons, plus a few purely cosmetic openings. The solar panel housing holds both cells on dedicated mounts, uses press-fit inserts for assembly, and has keyholes on the back for wall mounting.

![Screen housing, front]({{ "/assets/images/ePaper Display/Screen Side Detail Front.png" | relative_url }})
![Screen housing, back]({{ "/assets/images/ePaper Display/Screen Side Detail Back.png" | relative_url }})
![Solar panel housing, front]({{ "/assets/images/ePaper Display/Solar Side Detail Front.png" | relative_url }})
![Solar panel housing, back]({{ "/assets/images/ePaper Display/Solar Side Detail Back.png" | relative_url }})
{: .image-gallery}

<p><strong>Prototyping and Assembly</strong></p>

I printed the first prototype housing midway through the project, and we assembled and tested the first units with it. The initial test prints of the hinge mechanism were very loose, as the spring pins were not compressed enough to provide a suitable amount of friction. I arrived at the final hole diameters and print settings through trial and error, experimenting with hole diameter, layer height, and print orientation. Throughout this process, the global variables I had set up earlier made each change quick.

![Prototype mounted on a wall]({{ "/assets/images/ePaper Display/On Wall.jpeg" | relative_url }})
![Prototype standing on a desk, front]({{ "/assets/images/ePaper Display/On Desk Front.jpeg" | relative_url }})
![Prototype standing on a desk, back]({{ "/assets/images/ePaper Display/On Desk Back.jpeg" | relative_url }})
![Screen test in the front housing (1 of 3)]({{ "/assets/images/ePaper Display/Front Screen Test 1.jpeg" | relative_url }})
![Screen test in the front housing (2 of 3)]({{ "/assets/images/ePaper Display/Front Screen Test 2.jpeg" | relative_url }})
![Screen test in the front housing (3 of 3)]({{ "/assets/images/ePaper Display/Front Screen Test 3.jpeg" | relative_url }})
{: .image-gallery}

<p><strong>Looking Back </strong></p>

Coming off the [frame guarding project]({{ "/projects/2026-2-Frame-Guarding/" | relative_url }}), I made a point of starting DINO by setting design requirements and a timeline before designing anything. As a result, the design stayed on a steady course. The biggest change, replacing the hinge, happened early during the PCB layout, and I didn't have to make any major changes late in the project.

My biggest takeaway was how much the electrical design shaped the mechanical one. The hinge is the clearest example: a mechanism that worked fine on its own left too little room for the components on the edge of the board, and I only found out because I shared an early draft of the PCB outline with Nathaniel. The same pattern showed up across the whole product. The solar cells set the size of the solar panel housing, the wires had to cross the fold without leaving the housing, the sensors needed their own openings, and the board had to fit the housing's locating pins. Sharing my rough drafts early on meant those changes happened while they were still cheap to make.

This was also my first time performing a formal tolerance stack-up. Catching a likely fit problem on paper, before any boards were made, and then seeing the PCB fit the housing on the first check was very satisfying.

If I were to keep developing DINO, the hinge is the first thing I'd revisit. I'd like to estimate and test the its lifetime, so the project would cover the product's full life cycle, from first sketch to wear-out.
