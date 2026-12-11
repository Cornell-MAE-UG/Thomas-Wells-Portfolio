---
layout: project
title: "Ethics in Engineering Systems: The Boeing 737 MAX"
description: A ten-step engineering ethics case study of the MCAS design and certification failures
technologies: [Engineering Ethics, Systems Engineering, Case Study Analysis]
image: /assets/images/737 Max Ethics/thumbnail.jpg
---

I wrote this case study for Cornell's MAE 4300 course. It examines the two Boeing 737 MAX crashes in 2018 and 2019, which killed 346 people, and asks one central question: did Boeing's engineers and the organization meet their ethical obligations when they designed the MCAS flight control system to rely on a single sensor and kept it out of pilot training, given that the design met every regulatory requirement?

Following the ten-step case study method from Luegenbiehl and Clancy's *Global Engineering Ethics*, and measuring the decisions against the ASME Code of Ethics, I conclude that they did not. The accidents were not caused by one bad line of code or one careless engineer. They came from an engineering process in which technical shortcuts, commercial pressure and delegated regulatory oversight reinforced each other, producing an aircraft that was certified and compliant but still unsafe. The main lesson I take from it is that compliance is a minimum requirement, and that ethics should be treated as a design constraint from the start of a project.

<p><strong>Introduction </strong></p>

Two Boeing 737 MAX 8 aircraft crashed within five months of each other. Lion Air Flight 610 went down in the Java Sea on October 29, 2018, killing 189 people. Ethiopian Airlines Flight 302 crashed near Ejere, Ethiopia, on March 10, 2019, killing 157. In both accidents, a single faulty angle-of-attack (AoA) sensor caused the Maneuvering Characteristics Augmentation System (MCAS) to push the nose of the aircraft down again and again while the crews fought to keep it level [1], [5]. Regulators around the world grounded the fleet in March 2019, and it did not return to service in the United States until November 2020.

The 737 MAX is usually remembered as a story of flawed software. This paper argues that it is better understood as a failure of an engineering process, made up of technical design choices, organizational incentives and a regulatory structure. That process produced a certified, legally compliant aircraft that was still unsafe. The case raises a basic question for engineering ethics: what do engineers owe the public when the formal process says "yes" but sound engineering judgment says "not yet"?

To answer that question carefully, the analysis follows the ten-step case study procedure set out by Luegenbiehl and Clancy in *Global Engineering Ethics* [4]. The procedure moves from identifying issues, through facts, assumptions and definitions, to an ethical analysis, a resolution, the practical constraints on that resolution, and finally how the problem could have been avoided. The ethical standards applied are drawn from Luegenbiehl and Clancy's global engineering principles and from the ASME Code of Ethics of Engineers [3].

<p><strong>Step 1: Identifying Ethical Issues </strong></p>

Ethics concerns actions that can seriously affect the lives of others. In the 737 MAX program, the people most affected were passengers, flight crews and their families, none of whom took part in the design decisions. The case raises the following ethical questions:

- **Design redundancy.** Was it ethical for Boeing engineers and managers to approve a flight control function that could move the horizontal stabilizer repeatedly on the basis of a single AoA sensor, with no cross-check against the second sensor already on the aircraft?
- **Disclosure to pilots.** Was it ethical to keep MCAS out of the flight crew operations manual and out of pilot training, partly so that the MAX could share a type rating with the 737NG and avoid costly simulator training?
- **Disclosure to the regulator.** Did Boeing meet its obligation of honesty toward the FAA when the scope and authority of MCAS grew during flight testing, but the safety assessment and the information given to FAA technical staff did not fully reflect that growth?
- **Conflicting roles.** Can engineers who are employed by the manufacturer, and also act for the FAA as Authorized Representatives under delegated authority, serve both roles faithfully? Which loyalty comes first?
- **Dissent and escalation.** What did individual engineers and test pilots owe the public when their concerns about pilot reaction times, sensor failures or training were overruled or ignored?
- **Compliance versus responsibility.** Is meeting regulatory requirements enough to discharge an engineer's ethical responsibility for public safety?
- **Response after the first crash.** After Lion Air 610, was it ethical for Boeing and the FAA to keep the fleet flying with a bulletin and an emergency airworthiness directive, rather than grounding it until the design was fixed?

Although these questions can be listed separately, they are closely linked, and each one shaped the others. The decision to rely on a single AoA sensor (Issue 1) seemed acceptable only because Boeing assumed pilots would quickly recognize and counter an erroneous MCAS activation. That assumption depended on pilots knowing the system existed, and the decision to leave MCAS out of manuals and training (Issue 2) undermined it. A design choice and a documentation choice therefore combined to create a risk that neither would have created on its own.

The regulatory questions follow from this. The FAA's view of MCAS was incomplete (Issue 3), and much of its oversight was carried out by Boeing employees acting in a dual role (Issue 4). As a result, the outside check that might have caught the problem was weaker than it appeared. Where that check fell short, the remaining safeguard was the willingness of individual engineers to speak up (Issue 5). The response after the first crash (Issue 7) showed how much depended on it. Taken together, these links lead to the broadest question in the case: whether meeting regulatory requirements can ever be enough to fulfil an engineer's responsibility for public safety (Issue 6).

<p><strong>Step 2: Narrowing the Focus </strong></p>

This analysis focuses on one central question, which combines Issues 1, 2 and 6:

> Did Boeing's engineers and the organization meet their ethical obligations when they designed MCAS to rely on a single sensor and minimized its disclosure to pilots, given that the resulting design met regulatory requirements?

The main reason for this focus is that these two decisions are where the harm came from. The single-sensor design and the lack of pilot awareness turned a common sensor failure into a fatal accident. In both crashes, the crews faced a system they had not been told about, triggered by a failure the design did not guard against [1], [2].

These decisions are also within an engineer's control in a way that other factors are not. Production schedules and regulatory reform involve many actors, from executives to legislators. Sensor architecture, hazard classification and the content of crew documentation, by contrast, are decisions that engineers make or directly inform. For that reason, they offer the most direct way to examine what engineers owe the public.

Finally, the question exposes the gap between compliance and ethics. The FAA certified the 737 MAX, and both the FAA and Boeing later maintained that certification had been compliant [2]. A compliant design that still failed this badly is a clear test of whether meeting formal standards is enough. That question reaches well beyond aviation.

Issues 3, 4 and 5 (regulatory disclosure, conflicting roles and dissent) cannot be fully ignored, and are treated as part of the organizational context in Steps 3, 7 and 9, because they explain how the central decisions came to be made and accepted.

<p><strong>Step 3: Determining Relevant Facts </strong></p>

Luegenbiehl and Clancy group case facts into material facts, facts about individuals and facts about organizations [4].

### 3.1 Material Facts: System Design and Failure Modes

The 737 MAX's larger LEAP-1B engines had to be mounted further forward and higher on the wing, which made the aircraft tend to pitch up at high angles of attack. To preserve handling characteristics consistent with earlier 737 variants, Boeing added MCAS, which automatically commands nose-down stabilizer trim. Four design facts are central:

- **Expanded authority.** After flight testing in 2016, MCAS was extended from a narrow high-speed condition to low-speed flight, and its trim authority grew from about 0.6 to about 2.5 degrees per activation [2].
- **Single-sensor input.** MCAS read only one of the aircraft's two AoA sensors, so one bad reading could trigger it. An alert that would have flagged disagreement between the sensors worked only on aircraft that had bought an optional indicator [2].
- **Repeated activation.** MCAS could reactivate after each pilot trim input, with no limit on the total nose-down trim it could apply.
- **Optimistic pilot assumptions.** The safety assessment assumed pilots would counter an uncommanded activation within seconds. It did not consider the combination of alerts that a real failure produces [1], and Boeing's own 2012 simulator data showed a test pilot taking more than 10 seconds to respond [2].

Both accidents followed this path. On Lion Air 610, a replaced AoA sensor read about 21 degrees too high [5]. The same fault had occurred on the aircraft's previous flight, whose crew stopped the trim with the stabilizer cutout switches [5]. After the crash, Boeing issued a bulletin and the FAA an emergency airworthiness directive reminding crews of the existing runaway-trim procedure, and the fleet kept flying. Five months later, on Ethiopian 302, a sensor failed shortly after takeoff, and MCAS activated again when the crew restored electric trim [6]. While each design decision could be justified independently, their interaction produced a tightly coupled system with low tolerance for sensor failure and limited opportunities for human intervention. Because AoA sensors are exposed to bird strikes, icing and maintenance errors, such a failure was foreseeable over the life of a large fleet [1].

### 3.2 Facts Regarding Individuals: Stakeholders and Risk Distribution

The primary stakeholders included Boeing engineers and management, airline operators, pilots, regulators and passengers, but risk was not distributed evenly among them.

| Stakeholder | Influence over design | Knowledge of MCAS | Exposure to harm |
|---|---|---|---|
| Boeing engineers and test pilots | High | High, but often partial or limited to one subsystem | Low |
| Boeing management | Very high (schedule, cost, training targets) | Moderate | Financial and reputational |
| FAA certification staff | Moderate, much of it delegated | Incomplete | Low |
| Airlines | Low (purchase options, maintenance) | Low | Financial, reputational |
| Pilots | None | Little to none before Lion Air | Very high |
| Passengers and families | None | None | Very high (346 deaths) |

Individuals within Boeing show both the pressure and the dissent. The MAX's chief technical pilot asked the FAA to remove MCAS references from pilot materials, and later wrote that he had unknowingly misled the agency [2]. Factory manager Ed Pierson and engineer Curtis Ewbank both raised safety concerns internally.

Design authority sat with engineers, management and certification bodies, while pilots and passengers bore the consequences with little knowledge of MCAS. Those most exposed to harm had the least ability to influence design, training or disclosure. From an engineering ethics standpoint, such imbalances demand heightened responsibility from those with technical and institutional control.

### 3.3 Facts Regarding Organizations: Organizational Constraints and Regulatory Structure

Boeing launched the MAX in 2011 in response to the Airbus A320neo, which put the program under heavy cost and schedule pressure [2]. A core goal was that 737NG pilots could fly the MAX without simulator training. Boeing's contract with Southwest Airlines reportedly promised $1 million per aircraft if such training were required [2]. MCAS was not described in the flight crew operations manual, and most pilots did not know it existed until after Lion Air 610 [2]. Certification relied on the FAA's Organization Designation Authorization program, under which Boeing employees, acting as Authorized Representatives, performed many tasks on the agency's behalf. FAA staff did not have a full picture of MCAS's final authority [2], [7]. The House investigation summarized these failures as production pressure, faulty assumptions, a culture of concealment, conflicted representation and Boeing's influence over the FAA [2]. In 2021, Boeing agreed to pay more than $2.5 billion under a deferred prosecution agreement over misleading the FAA about MCAS.

### 3.4 Summary of the Facts

Taken together, the three groups of facts describe one pattern. A design with little tolerance for a single sensor failure (Section 3.1) placed its risk on people with no say in it (Section 3.2). It did so under organizational and regulatory conditions that discouraged close scrutiny (Section 3.3).

These conditions encouraged treating MCAS as a change that would not alter the aircraft's basic handling or require new pilot training. That label served the goal of a shared type rating, and it reduced independent scrutiny of what was in fact a safety-critical feature. They did not require unethical intent to produce unsafe outcomes. Instead, safety margins were systematically compressed to satisfy schedule, cost and certification constraints. Engineers could make locally rational decisions, sensible within their own scope, information and incentives, that collectively increased system-level risk [2].

<p><strong>Step 4: Making Reasonable Assumptions </strong></p>

Even with two accident reports, a congressional investigation and an international technical review, important facts are still missing. Most of the gaps concern what particular people knew and when they knew it. The assumptions below are used in the rest of the analysis.

| Missing fact | Reasonable assumption | Basis |
|---|---|---|
| How many engineers understood that MCAS's authority had grown *and* that it relied on one sensor | Few engineers saw both facts together. Most worked on one subsystem or one stage of the safety assessment. | Large programs divide work, and the House report describes information that was not shared across teams or with the FAA [2]. |
| Whether engineers raised objections to the single-sensor design | Some concerns were raised, often informally, and were not escalated through formal safety channels. | The report documents engineers and test pilots raising concerns about related issues that did not change the design [2]. |
| What the FAA would have required with full information | With a full picture of MCAS's final authority, FAA specialists would likely have asked for a higher hazard classification, more redundancy or simulator training. | The post-crash fixes required exactly these changes [7]. |
| The cost of safer alternatives | Comparing both AoA sensors and limiting MCAS authority would have cost little compared with the program's size. Simulator training would have cost more, mainly through customer commitments. | The software fix eventually adopted was modest in engineering terms. The training cost was large mainly because of contract terms. |
| How much margin the design left for crew response | Very little. The safety case relied on a fast, correct crew response under heavy workload, which a robust design should not need. | The NTSB found that the safety assessment did not account for the combined alerts of a real failure [1], and Boeing's own simulator data showed slow responses [2]. |
| The intent of managers and engineers | No one intended to cause harm. Decisions were driven by cost, schedule and competitive pressure, combined with trust in existing procedures. | This assumption is consistent with the evidence. It also makes the case more useful, because it shows how harm can arise without bad intent. |
| How much factors outside the MCAS design contributed | Other factors, such as a miscalibrated replacement sensor, were present, but the design decided the outcome. A well-engineered system should tolerate a foreseeable sensor fault whatever its origin. | The investigating authorities weighed contributing factors differently [5], [6], but all identified MCAS's design as a central factor. |

These assumptions are deliberately moderate. They do not assume bad faith, and they give individual engineers the benefit of the doubt about what they knew. If the ethical conclusion holds under these assumptions, it will hold even more strongly under harsher ones.

<p><strong>Step 5: Undertaking Definitional Clarification </strong></p>

Several terms recur throughout this analysis and carry technical meanings, value connotations or both. Because their definitions affect the conclusion, they are clarified here. Terms that appear only once are defined where they are used.

| Term | Clarification | Value connotation |
|---|---|---|
| Safety | Not the absence of all risk, but risk kept low enough that the people bearing it would reasonably accept it. In aviation, this is set as target probabilities for each class of failure. | Calling a design "safe" implies a judgment that its remaining risk is acceptable. That judgment should not be made only by those who gain from it. |
| Failure classification | FAA guidance ranks failure effects as minor, major, hazardous or catastrophic. Catastrophic failures must be extremely improbable (on the order of 1 in a billion flight hours) and must not result from a single failure. Hazardous failures must be extremely remote (on the order of 1 in 10 million). | Classification is a technical step, but it decides how much redundancy is required. Classifying a failure lower than its real effect is an ethical choice, even if it looks like a paperwork choice. |
| Redundancy / single point of failure | Redundancy means a function can survive the loss of one component. A single point of failure is a component whose failure alone defeats the function. | With two sensors already installed, relying on one was a choice, not a limitation of the hardware. |
| Compliance | Meeting the requirements of regulations and certification standards as interpreted and approved by the regulator. | Compliance is a minimum set by law. It is easy to treat it as the full measure of ethical duty, and this case shows why that is a mistake. |
| Transparency, disclosure and concealment | Disclosure means giving others information they need for their own decisions. Concealment means deliberately keeping back such information. Omission falls between the two. | Leaving MCAS out of the crew manual may have begun as an omission, but once it was done to avoid a training requirement it was closer to concealment. |
| Paramount | Above all other considerations. | In the ASME Code, public safety is not one interest to be balanced equally against others. It takes priority when serious harm is at stake [3]. |

<p><strong>Step 6: Conducting Ethical Analysis </strong></p>

### 6.1 Relevant Principles

Luegenbiehl and Clancy derive basic principles from the nature of engineering itself, independent of any one national culture [4]. The five that bear on the central question are shown below with the related ASME provisions [3]. The last row adds the duty of loyalty to the employer, which pulls against the others in this case.

| Principle | What it asks of engineers | How it applies to MCAS | Related ASME provision |
|---|---|---|---|
| Public safety | Protect the public from serious physical harm caused by the technology engineers develop. | A single-sensor input with repeated authority exposed the public to a foreseeable catastrophic failure. | Canon 1: hold paramount the safety, health and welfare of the public. |
| Human rights | Respect the basic rights of people affected by engineering work, including the right not to be exposed to serious risk without their knowledge. | Passengers and pilots carried a risk that was hidden from them. | Fundamental Principle I: use knowledge and skill for the enhancement of human welfare. |
| Engineering competence | Take on only work one is competent to do, and apply the full knowledge of the field. | The human factors assumptions about pilot response were not tested against realistic combined alerts [1]. | Canon 2: perform services only in areas of competence. |
| Scientifically founded judgment | Base engineering decisions on evidence and sound analysis, not on outside pressure. | The hazard assessment was not fully revisited after MCAS's authority grew, and contrary simulator evidence was not acted on [2]. | Fundamental Principle II: be honest and impartial. |
| Openness and honesty | Share information truthfully with those who have a legitimate need for it. | MCAS was largely absent from pilot materials, and the FAA did not receive a full description of the final design [2], [7]. | Canon 7: issue public statements only in an objective and truthful manner. |
| Loyalty to the employer | Serve the employer faithfully, within the limits of professional duty. In return, the employer owes engineers the information, authority and freedom from retaliation needed to judge safety [4]. | Boeing could rightly expect help in competing and controlling costs, but not help in keeping a safety risk out of view. | Canon 4: act as faithful agents or trustees for each employer or client. |

### 6.2 Conflicts and Precedence

The principles conflict at three points. Public safety pulled against loyalty, because sensor redundancy, a higher hazard classification or simulator training would have cost money and time. Openness pulled against commercial interest, because full disclosure of MCAS risked the training requirement Boeing wanted to avoid. Independent judgment pulled against deference to process, because the certification process and industry assumptions about pilot response did not fit the evidence.

In each conflict, public safety and openness should take precedence. Both the ASME Code and Luegenbiehl and Clancy treat public safety as the engineer's primary obligation, and loyalty to an employer is limited by it rather than competing with it. This ranking is fully applicable when the possible harm is serious, falls on people who have not consented to it and is reasonably foreseeable. It does not require removing every risk at any cost, since cost and loyalty properly settle many smaller tradeoffs. What it forbids is trading away protection against foreseeable catastrophic failure for commercial gain, especially when those at risk are unaware of the trade. Two further principles support this ranking. Martin and Schinzinger describe new technology as an experiment on the public, whose subjects are owed informed consent, meaning agreement to a risk they understand [8]. Pilots and passengers could not consent to a risk they did not know about. The ALARP principle (as low as reasonably practicable) holds that risk should be reduced until further reduction costs far more than it gains. A cross-check between two sensors already installed easily met that test.

### 6.3 Ethical Responsibility Beyond Compliance

The ASME Code of Ethics requires engineers to "hold paramount the safety, health, and welfare of the public" and to exercise independent judgment in the performance of their professional duties [3]. The 737 MAX program achieved regulatory compliance, but ethical responsibility extends beyond meeting minimum standards. Design choices that reduced redundancy, constrained pilot understanding and limited training conflicted with the broader obligation to protect public welfare, even if they satisfied formal requirements.

This case highlights the ethical gap between compliance-based safety and outcome-based responsibility. Compliance asks whether the rules were followed as approved. Responsibility asks whether the system will protect the people who depend on it under the conditions it will actually meet. When the regulator's picture of a system is incomplete, compliance can certify only that picture, not the real system. From an ASME perspective, adherence to process cannot substitute for accountability for real-world consequences.

<p><strong>Step 7: Reviewing the Process </strong></p>

Case analysis is iterative. Looking back across Steps 1 to 6 as a whole brings out connections and implications that only become clear once the earlier steps are in place.

#### Overlooked issues

- **The decision after the first crash.** Issue 7 also bears directly on the resolution. After Lion Air 610, the FAA's own risk analysis reportedly projected many more fatal accidents over the fleet's life if MCAS was not fixed [2]. The fleet kept flying on the strength of a bulletin reminding pilots of an existing procedure. This was a second, separate decision point, and it was made with far more information than the original design decisions.
- **The persistence of culture.** In January 2024, a door plug blew out of a 737 MAX 9 operated by Alaska Airlines shortly after takeoff. This event, years after the MCAS fix, suggests that the organizational conditions found by the House committee were not resolved by a software change alone.

**Facts to revisit.** The position of the Authorized Representatives, introduced in Section 3.3, is worth examining more closely. They were Boeing employees doing the FAA's work, with their pay and careers controlled by Boeing. Their position is a concentrated form of the conflict between Issues 4 and 5. It also shows why individual integrity, however real, could not fully protect the public in this structure.

**Terms to clarify further.** The term "foreseeable" carries much of the argument in Steps 3, 4 and 6. It does not mean that a particular accident was predicted. It means that, given the size of the fleet, the number of flights and the known causes of sensor faults, a failure of this kind was likely to occur at some point in the aircraft's service life. Engineers are expected to design for failures that are foreseeable in this sense, not only for those they expect on any given flight.

**Additional principles.** The review also brings forward the principle of **learning from failure**. An organization is responsible both for its initial design and for how it responds to evidence that the design is flawed. The 2012 simulator result and the Lion Air accident were both such evidence [2]. This principle supports the conclusion in Step 8, and it shapes the recommendations in Step 10.

None of these points changes the answer to the central question. They do widen it: responsibility extends past the original design to the response after the first accident, and to the culture that outlasted both.

<p><strong>Step 8: Resolving the Issue </strong></p>

**Conclusion:** No. Boeing's engineers and the organization did not meet their ethical obligations when they designed MCAS to rely on a single sensor and minimized its disclosure to pilots. The design's regulatory compliance does not change this conclusion.

#### Justification

- **Public safety was not held paramount.** A function with authority to drive the aircraft into a dive depended on a single sensor that was known to fail in service. A cross-check with the second sensor was available at low cost. Under the conditions identified in Step 6, safety should have taken priority, and it did not.
- **The judgment was not scientifically founded.** The hazard assessment was not fully updated when MCAS's authority grew. Its pilot-response assumptions were contradicted by the company's own simulator data and were never tested against realistic combinations of alerts [1], [2].
- **Openness and honesty were not maintained.** Pilots were not told about a system that could take control of the stabilizer, and the regulator did not receive a full description of the final design. The goal of avoiding simulator training made this omission a choice that served commercial interest.
- **Compliance cannot settle the question.** Certification approved the design as the regulator understood it. Because that understanding was incomplete, compliance could not show that the real system was acceptably safe.

**How responsibility is distributed.** The answer applies differently to different actors.

- **The organization** bears the largest share. Boeing set the training target, the schedule and the incentives, and it controlled how information flowed to the FAA. These are failures of the organization, not of any one person.
- **Managers and senior technical leaders** who knew both the expanded authority and the single-sensor dependency had a clear duty to stop the design or escalate it.
- **Individual engineers** with partial knowledge were not responsible for decisions they could not see. They were, however, obligated to raise concerns within their area of knowledge and to press them when they were brushed aside.
- **Authorized Representatives** carried a special duty, because they acted for the public's regulator. Their duty ran to the FAA and the public first.

The same reasoning applies to the decision after Lion Air 610. Once there was a fatal accident and an internal forecast of more, grounding the aircraft until the design was fixed was the course that public safety required.

<p><strong>Step 9: Identifying Practical Constraints </strong></p>

The resolution in Step 8 describes what should ideally have happened. Real engineers work under constraints, and some of these may partly excuse individuals, though rarely organizations.

### 9.1 Dissent, Escalation and Professional Risk

Whistleblowing, which means reporting a serious concern outside the normal chain of command, and internal dissent are critical but constrained mechanisms for ethical intervention in engineering organizations. Engineers who recognize systemic risk may face professional retaliation, reputational harm or career stagnation when they escalate concerns that conflict with organizational priorities. Although ASME ethics emphasize responsibility to the public, organizational cultures often discourage escalation by framing safety concerns as obstacles to progress or efficiency.

The 737 MAX case shows this pattern. The House investigation found that concerns raised by engineers and test pilots did not lead to design changes, and that Authorized Representatives felt pressure from program managers [2]. Employees who raised concerns publicly after the crashes described cultures in which raising problems was unwelcome. In the absence of structural protections, ethical action depends disproportionately on individual moral courage rather than robust governance. This reliance is itself a system-level failure, as ethical responsibility should not hinge on personal risk tolerance.

### 9.2 Possible Excusing Conditions

**Divided knowledge.** Most engineers saw only part of the system, and few knew both MCAS's final authority and its dependence on a single sensor. For those engineers, this is a substantial excuse, since no one can be blamed for a risk they had no reasonable way to see. It does not extend to the people who designed the flow of information, or to those who chose not to ask.

**Fear of retaliation.** Raising concerns could cost an engineer a job or a career, and junior engineers were especially exposed. This fear partly excuses a decision not to go outside the company. It does not excuse failing to raise a concern internally at all.

**Reliance on the regulator.** The FAA approved the design, and engineers who believed it had full information could reasonably defer to that approval. The excuse holds only for those who did not know the FAA's picture was incomplete. It offers nothing to those who shaped what the FAA saw.

**Industry-standard assumptions.** The pilot response times in the safety assessment came from accepted industry practice, which gives the engineers who used them a weak excuse at most. Standards are a starting point, and Boeing's own test data contradicted these ones. Competent judgment required noticing that.

**Schedule pressure.** Deadlines limited the time available for analysis. Individuals with no control over the schedule are partly excused by this, but the organization, which set the schedule, is not.

**Competitive pressure.** Without a fast, inexpensive response to the A320neo, Boeing risked losing major customers. This is the constraint most often cited in the company's defense, but it explains the decisions rather than excusing them. Commercial survival is a legitimate goal, yet it cannot justify placing a hidden catastrophic risk on others.

The pattern across these conditions is clear. Practical constraints can reduce the blame of individual engineers, especially those with limited knowledge or power. They do not excuse the organization, because the organization created the constraints. An institution cannot cite pressures it imposed on itself as an excuse for the results of those pressures.

<p><strong>Step 10: Avoiding Ethical Problems </strong></p>

The 737 MAX crisis could have been prevented at several levels. The failures were systemic, so the remedies must be systemic as well.

#### Technical measures

- Give any function with authority over primary flight controls input from more than one sensor, with a disagreement check that disables it safely.
- Limit automatic authority so that a pilot can always override the system with normal control forces.
- Reassess the hazard classification whenever a system's scope or authority changes, and treat that reassessment as a formal gate.
- Test pilot-response assumptions in realistic failure scenarios, with all the alerts that would occur together, using line pilots as well as test pilots.

These are the changes Boeing made before the aircraft returned to service. The revised MCAS compares both AoA sensors, activates only once per event and cannot command more nose-down trim than the pilot can counter with the control column. It is notable that a fix this modest was available from the start.

#### Organizational measures

- Separate safety decisions from program management, with a safety review function that reports independently to senior leadership or the board.
- Give engineers formal, protected channels for raising concerns, and require documented responses to them.
- Place Authorized Representatives in a reporting line independent of the program whose work they review.
- Treat training requirements as an engineering result to be determined, not a commercial target to be met.

**Regulatory measures.** In December 2020, Congress passed the Aircraft Certification, Safety, and Accountability Act. Among other reforms, it requires manufacturers to disclose safety-critical information to the FAA and strengthens protections against undue pressure on Authorized Representatives. More broadly, the regulator should keep direct technical control over safety-critical functions instead of delegating them.

**Professional measures.** Individual engineers can treat disclosure as part of the design. A system is not finished until the people who must operate it understand what it does and how it can fail.

### Ethics as a System Design Constraint

The 737 MAX crisis demonstrates that ethical failure in engineering is rarely the result of individual negligence or incompetence. Instead, it emerges from the interaction of technical complexity, organizational incentives and regulatory structures that normalize risk and diffuse responsibility. Sociologist Diane Vaughan called this process the *normalization of deviance* in her study of the Challenger disaster [9]. Small departures from sound practice become acceptable one at a time, until the organization no longer sees them as departures.

An ASME-aligned approach to engineering ethics requires treating safety not as a compliance milestone, but as a system-level design constraint that governs technical decisions, organizational processes and regulatory engagement. Engineers already design around physical constraints such as loads, temperatures and failure rates. Ethical constraints, including protection of the public, honesty with operators and regulators and fairness to those who bear risk, belong in the same category. They should be specified at the start, checked at every design change and never traded away quietly when the schedule tightens.

Ethical engineering, therefore, is not an abstract ideal. It is a requirement for designing systems that remain safe under real-world pressures and uncertainty. Three hundred forty-six people lost their lives because that requirement was not treated as one.

<p><strong>References </strong></p>

- [1] National Transportation Safety Board, *Safety Recommendation Report ASR-19-01: Assumptions Used in the Safety Assessment Process and the Effects of Multiple Alerts and Indications on Pilot Performance*, Washington, DC, Sept. 2019. [Online](https://data.ntsb.gov/investigations/AccidentReports/Reports/ASR1901.pdf)
- [2] U.S. House Committee on Transportation and Infrastructure, *Final Committee Report: The Design, Development & Certification of the Boeing 737 MAX*, Sept. 2020. [Press release and report](https://democrats-transportation.house.gov/news/press-releases/after-18-month-investigation-chairs-defazio-and-larsen-release-final-committee-report-on-boeing-737-max)
- [3] ASME, *Code of Ethics of Engineers*, Society Policy P-15.7, rev. Oct. 2024. [Online](https://asme.org/getmedia/1d9d64bf-f6a7-4e75-a8f5-0cabd8c04269/P-15-7-Ethics_2.pdf)
- [4] H. Luegenbiehl and R. Clancy, *Global Engineering Ethics*. Oxford, UK: Butterworth-Heinemann, 2017.
- [5] Komite Nasional Keselamatan Transportasi (KNKT), *Aircraft Accident Investigation Report: PT. Lion Mentari Airlines Boeing 737-8 (MAX), PK-LQP*, Jakarta, Indonesia, Oct. 2019.
- [6] Ethiopian Aircraft Accident Investigation Bureau, *Final Report on the Accident to Ethiopian Airlines Flight ET302, Boeing 737-8 (MAX), ET-AVJ*, Addis Ababa, Ethiopia, Dec. 2022.
- [7] Joint Authorities Technical Review, *Boeing 737 MAX Flight Control System: Observations, Findings, and Recommendations*, Oct. 2019.
- [8] M. W. Martin and R. Schinzinger, *Ethics in Engineering*, 4th ed. New York, NY: McGraw-Hill, 2005.
- [9] D. Vaughan, *The Challenger Launch Decision: Risky Technology, Culture, and Deviance at NASA*. Chicago, IL: University of Chicago Press, 1996.
{: .references}
