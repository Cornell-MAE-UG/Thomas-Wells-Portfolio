---
layout: project
title: "HAAS Machining: Endmill Pedestal"
description: Personal CNC milling project on a HAAS mill
technologies: [HAAS CNC Mill, CAM]
---
{% comment %}
  TODO: confirm the technologies list above (which CAM software?).
  TODO: add `image: /assets/images/HAAS Machining/<thumbnail file>` to the front matter once images are in
        (the pedestal with the endmill in it would make a good thumbnail).
  Image spots below are written inside comment blocks: rename FILE and move the lines out of the block to use them.
{% endcomment %}

As a design engineer, I think it's important to understand how the parts I design actually get made. During my summer 2026 internship at PA Consulting, I was trained on the shop's HAAS CNC mill and kept machining throughout the rest of the summer.

<p><strong>Endmill Pedestal </strong></p>

The first time I ran the HAAS, I broke an endmill. To commemorate it, I designed and machined a small pedestal for that broken endmill as a personal project.

I incorporated features I thought would be fun to explore, namely several pockets and a tight-fitting hole for the endmill itself. To get the fit just right, I used inverse wear to dial in the hole until the endmill comes out with a satisfying pop.
{% comment %}TODO: briefly explain what "inverse wear" means here (adjusting the tool wear offset to make small changes to the hole size?).{% endcomment %}

{% comment %}TODO: material, stock size, number of setups, toolpaths/CAM software, and anything you learned or would do differently.{% endcomment %}

{% comment %}IMAGE ROW: raw stock photos
![Raw stock]({{ "/assets/images/HAAS Machining/FILE" | relative_url }})
![Cut stock]({{ "/assets/images/HAAS Machining/FILE" | relative_url }})
{: .image-row}
{% endcomment %}

{% comment %}IMAGE ROW: finished pedestal + pedestal holding the endmill
![Finished pedestal]({{ "/assets/images/HAAS Machining/FILE" | relative_url }})
![Pedestal with the broken endmill]({{ "/assets/images/HAAS Machining/FILE" | relative_url }})
{: .image-row}
{% endcomment %}
