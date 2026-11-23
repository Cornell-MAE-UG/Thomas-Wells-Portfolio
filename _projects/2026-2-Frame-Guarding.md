---
layout: project
title: Machine Frame Guarding
description: Operator safety guarding for an automation platform
technologies: [SolidWorks, SolidWorks PDM, Technical Drawings, Fabrication]
image: /assets/images/Frame Guarding/Full Guarding Iso View.png
---
{% comment %}
  TODO: confirm the technologies list above.
{% endcomment %}

During the summer of 2026 I interned as a mechanical engineer at PA Consulting in Concord, MA. The first project I worked on was designing safety guarding for a piece of complex automation equipment. The project is under confidentiality, so most details about the system itself are kept vague and some images are left out, but the lessons I learned from the project are worth sharing.

<p><strong>Background </strong></p>

Before I arrived, the project had already been underway for some time, and the team had identified a significant risk to the operator during platform testing and operation. My task was to address this risk, so I began by compiling the objectives of my design. 

I found that the guarding needed to:
- Protect the operator during system operation
- Be easily removable when the machine is shut down, to provide easy access to internal components
- Make it impossible to interact with internal components while the system is active. Opening a guard triggers an emergency stop
- Still allow the operator to visually inspect the system while it runs

I also decided to approach this project with a forward looking perspective: I thought it would be a good achievement if my design could be the foundation of the safety system that made it into the field.

The timeline also shaped this early stage. Initially, I was tasked with delivering a finished solution in just over three weeks. As the project went on that deadline was greatly relaxed, but by then it had already shaped how I approached the work. I talk more about this at the bottom of this page.

![Project Gantt chart]({{ "/assets/images/Frame Guarding/Gantt Chart.png" | relative_url }}){: .center-image}

<p><strong>Concept Exploration </strong></p>

From the beginning, I settled on making the guarding out of ¼" thick clear polycarbonate panels. I chose this material for its high impact resistance. I also knew that a contactless safety switch had to be mounted on each panel that, when separated from its mating half, triggers an emergency stop for the whole system. These switches were already used elsewhere in the system, so reusing them kept integration simple for the EE team.

For the mechanical design of the guarding, I began by exploring seven different ways of opening up each section of the frame: a single full panel, a bifold panel, a non-rigid cover that coils up into a housing, fully removable panels held on by magnets, split panels, a panel on a linkage, and sliding panels. Each one traded off how much space it takes up when open, how many panels and safety switches it needs, and how complicated the mechanism would be.

![Door option: Full panel]({{ "/assets/images/Frame Guarding/Concept Full Panel.png" | relative_url }})
![Door option: Bifold]({{ "/assets/images/Frame Guarding/Concept Bifold.png" | relative_url }})
![Door option: Non-rigid cover]({{ "/assets/images/Frame Guarding/Concept Non-Rigid.png" | relative_url }})
![Door option: Removable]({{ "/assets/images/Frame Guarding/Concept Removable.png" | relative_url }})
![Door option: Split panel]({{ "/assets/images/Frame Guarding/Concept Split Panel.png" | relative_url }})
![Door option: Panel with linkage]({{ "/assets/images/Frame Guarding/Concept Linkage.png" | relative_url }})
![Door option: Sliding panel]({{ "/assets/images/Frame Guarding/Concept Sliding.png" | relative_url }})
{: .image-gallery}

To compare them, I built a weighted decision matrix scoring each concept on cost of goods, number of sensors, ease of use, space occupied, overall complexity, and future adaptability. Two concepts stood out from the rest for their simplicity and effectiveness: the bifold and the removable designs.

![Decision matrix]({{ "/assets/images/Frame Guarding/Decision Matrix.png" | relative_url }}){: .center-image}

<p><strong>Side Guards </strong></p>

![Side guard concept sketch]({{ "/assets/images/Frame Guarding/Side Panel Concept Sketch.png" | relative_url }}){: .inline-image-l}

The side guards use the bifold design and are split into three segments along the frame. Each door is made of ¼" clear polycarbonate panels joined by piano hinges, so the top portion can be opened on its own for quick access. The doors mount to a rail on the frame through panel mounting brackets and lower hinges. Magnetic latches secure the lower panel, a thumb screw locks the upper panel, and a safety switch on each door triggers the emergency stop when it opens.

The two notable changes from my initial sketches to the final design are the locations of the safety switches and the hinges used for mounting. My initial location for the switches conflicted with the top guarding pieces, and I found that the off-the-shelf U-shaped pivots were not offered for 20mm rails. Instead I replaced them with an additional length of rail that each lower panel would mount to. This allowed me to use a different off-the-shelf hinge to connect each door to the overall frame.

![Side guards detail]({{ "/assets/images/Frame Guarding/Side Panel Detail.png" | relative_url }}){: .center-image}

![Side view of the full guarding]({{ "/assets/images/Frame Guarding/Full Guarding Side View.png" | relative_url }}){: .center-image}

<p><strong>Top Guards </strong></p>

The top guards sit on aluminum extrusion rails mounted to the frame. Each clear polycarbonate panel is located by shoulder screws riding in keyhole slots, and a quick release pin locks it in place. Handles, 3D printed guard extensions, and a 3D printed bracket for the safety switch round out the assembly.

![Top panel concept sketch]({{ "/assets/images/Frame Guarding/Picture12.jpg" | relative_url }})
![Top panel switch mount sketch]({{ "/assets/images/Frame Guarding/Top Panel Switch Mount Sketch.jpg" | relative_url }})
{: .image-row}

These went through several changes after the initial design review, but the biggest change came from new information I was given on what components the guards had to interface with on the machine. I was informed that new components would need to occupy some of the space the mounting rails were currently occupying. Operating under the initial time crunch, I made a very quick adjustment, shortening the rails and replacing them with 3D printed pieces that would cover the space when the new components were not installed. This hasty adjustment would come back to bite me later on.

![Top guards: full span]({{ "/assets/images/Frame Guarding/Top Panel Detail.png" | relative_url }})
![Top guards: long end detail]({{ "/assets/images/Frame Guarding/Long End Detail.png" | relative_url }})
![Top guards: short end detail]({{ "/assets/images/Frame Guarding/Short End Detail.png" | relative_url }})
![Top view of the full guarding]({{ "/assets/images/Frame Guarding/Full Guarding Top View.png" | relative_url }})
{: .image-gallery}

<p><strong>Build and Problems Encountered </strong></p>

Once the panels arrived, I helped build the guarding onto the frame, and a couple of problems showed up. Shortening the top rails had left one panel cantilevered off the end of its rails, which I solved by adding a counterweight. The off-the-shelf magnets for the door latches also turned out to be too weak, so I designed custom magnet housings to replace them.

![All guard panels laid out before mounting]({{ "/assets/images/Frame Guarding/Panels Laid Out.jpg" | relative_url }}){: .center-image}

![Problem: one panel left cantilevered off the end of its shortened rails]({{ "/assets/images/Frame Guarding/End Cantilever.jpg" | relative_url }})
![Fix: a counterweight on the panel]({{ "/assets/images/Frame Guarding/Cantilever Fix.jpg" | relative_url }})
![Problem: the off-the-shelf magnetic latch was too weak]({{ "/assets/images/Frame Guarding/Weak OTS Latch.jpg" | relative_url }})
![Fix: custom magnet housings]({{ "/assets/images/Frame Guarding/Improved Latch.jpg" | relative_url }})
{: .image-gallery}

This project was also my first time making technical drawings and taking them through a formal review. For a first attempt, it took only three rounds to reach the final drawing, which I was happy with. I haven't used GD&T properly in a drawing yet, so that's what I'd like to learn next.

![Technical drawing sample]({{ "/assets/images/Frame Guarding/Technical Drawing Sample.png" | relative_url }}){: .center-image}

<p><strong>Looking Back </strong></p>

As my first introduction to a consulting environment, this project taught me a lot about the difference between what I thought a mechanical engineer should be doing and what the job actually called for. I came in with the mentality that I needed to deliver, to show that I'm smart and that I can solve complicated problems. Because of that mindset, I didn't spend enough time analyzing the problem I was given and the context around it. Instead, I jumped straight into solving what was in front of me.

The two key mistakes I made were:
1. Not spending enough time understanding the requirements
2. Not pushing back on an unnecessarily tight timeline

The requirements I set for myself during the design phase weren't very specific. The only number in them was a maximum gap between panel segments:
- ~8mm maximum gap between panel segments
- Panels can be easily opened and closed with one hand, as the operator's other hand is holding a dead man's switch
- Volume occupied when open is minimized: panels should completely clear the covered segment and stay at rest when open
- Minimize the number of safety switches

I you noticed, there's a discrepancy between this list I just gave and the initial one at the top of this page. At the beginning of the project, I stated that it should be impossible for the operator to access the system internals, but now at the end it's suddenly okay. This is due to a misunderstanding between what the safety team (which was not on site), and what the local team understood what the purpose of the guarding was. The safety team envisioned that under no circumstances would the operator be able to access the system internals while it was powered up, while the local design and build team envisioned the guarding and dead mans switch as a method to shut down the machine in the case of an accident when someone was working on it while it was powered up. Over the course of the design process, I unknowingly designed for what the people around me were talking about, and not the actual requirements I was given. 

Part of this came from the accelerated timeline. I felt pressured to deliver quickly and didn't feel like I had the time to dig into the requirements. Part of it was communication: I should have reached out early to the key stakeholders with my questions about the system requirements. If I had, I would have saved time and effort later down the line.

The biggest lesson I'm taking away is that the beginning of the design process is the most important phase. Spending time up front is scary because it feels like it's taking time away from design, but it saves time in the long run by catching problems early. Systems engineering is real and important, and this project is part of the reason I'm pursuing a master's in systems engineering at Cornell.

Skills I gained from this project:
- **Technical:** drafting, shoulder screws, keyhole slots
- **Non-technical:** timeline management, setting requirements, understanding the problem
