# A320 Aircraft Systems · Exam 2

**Exam 2 covers ATA 24 and ATA 29 after Green.** This is the reported scope. No separate lecturer notice was available. Pneumatics and Green are prerequisites only. Expect no notes and no calculator, and expect wrong answers to lose marks (reported, not in the course files; the size of the penalty is unknown). Page numbers include covers. Use these course configurations for exam study only.

For a “select the false statements” question, underline **false**. Mark each clause separately. A correct pressure with the wrong sensor, or a live source behind an open contactor, makes the whole claim false.

## Closed-book numbers

Without notes, these have to come from memory. Cover the right column and recite it.

| Item | Value |
|---|---|
| System pressure · PTU differential | 3,000 psi · 500 psi |
| Blue reservoir maximum / normal / low | 8 / 6 / 2 L |
| Green reservoir maximum / normal / low | 18 / 14 / 3 L |
| Reservoir air · low air warning Blue / Green | 50 psi (3.5 bar) · 30 / 22 psi |
| Engine 1 reservoir air restrictor | 65 psi (reduced to 50 psi) |
| Blue return filter · case-drain filter clogging | 29 psi · 87 ± 8.7 psi (6 ± 0.6 bar) |
| Neutral leakage limits Yellow / Green / Blue | below 10 / 9 / 7.5 L/min |
| Hydraulic line colour codes | Green 1 · Blue 2 · Yellow 3 |
| Blue pump thermal protection · TR overtemperature | 165 °C · 171 °C |
| IDG generator · APU generator speed | 12,000 · 24,000 rpm |
| AC · nominal DC | 115 V, 400 Hz · 28 V |
| IDG oil fill limit | 40 psi |
| AC bus IDs | 1XP (AC 1), 2XP (AC 2), 4XP (AC ESS), 8XP (AC ESS SHED), 901XP (AC STAT INV) |
| DC bus IDs | 1PP (DC 1), 2PP (DC 2), 3PP (DC BAT), 4PP (DC ESS), 8PP (DC ESS SHED), 701PP / 702PP (HOT 1 / 2) |
| Normal / emergency overhead ELEC panels | 35VU / 21VU |
| TR current limits | 200 A continuous, 300 A 5 min, 500 A 30 s, 1,000 A 1 s |
| TR voltage no load / at 200 A | 30.2 / 27.5 V |
| TR contactor opens on low current | below 1 A |
| RAT speed · operation (ATA 29) · inverter bridge (ATA 24) | 4,800–6,400 rpm · under 4.5 s · 10 s (do not subtract) |
| Automatic RAT deployment | (ADIRS 1 > 100 kt OR ADIRS 2 > 100 kt) AND AC BUS 1 OFF AND AC BUS 2 OFF |

**With a penalty for wrong answers,** judge each statement on its own and mark it only if you can name the path or the number behind it. Leave a blind guess blank. Any arithmetic should work by hand, for example $27.5\times200=5{,}500$.

## 1 · Review — bleed air and Green

The pneumatic system supplies reservoir air to keep pump inlets fed. Green [verde] uses the engine 1 pump. It exchanges shaft power with Yellow via the PTU. The Green service panel has the common reservoir filling selector. These connections explain why the earlier diagrams still matter.

Revisit [air sources](https://sergiogd112.github.io/mq2-study-videos/va-1-pneumatic-system.html), [valve logic](https://sergiogd112.github.io/mq2-study-videos/va-2-bleed-valves.html) and [Green](https://sergiogd112.github.io/mq2-study-videos/va-3-hydraulic-green.html). Sources — ATA 36 pp. 3–5, 13–24, 32–34 and ATA 29 pp. 2–12.

## 2 · Yellow, hydraulic users and power transfer

Memorise the **user map [consumidores]** from ATA 29 p. 7. A surviving actuator supply does not restore all the original channels.

| Circuit | Distinctive loads | Flight controls |
|---|---|---|
| Green | Landing gear, nose steering, normal brakes, reverser 1, yaw damper 1 | Spoilers 1 and 5, left elevator, both ailerons, rudder, stabiliser, slats and flaps |
| Blue [azul] | Emergency generator motor (CSM/G) | Spoilers 3, both elevators and ailerons, rudder, slats |
| Yellow [amarillo] | Alternate brakes, cargo doors, reverser 2, yaw damper 2 | Spoilers 2 and 4, right elevator, rudder, stabiliser, flaps |

Distinguish drive motors from wing-tip brakes (WTB). Both slat WTBs have Green and Blue. Flap WTBs have Blue on both sides plus Green right and Yellow left. Read the diagram upwards. Above each priority valve [válvula de prioridad] are Green gear/steering/high lift, Blue CSM/G/slats and Yellow flaps. At low pressure these branches can be isolated to conserve primary control supply. Normal braking has a separate selector.

**Power transfer unit [unidad de transferencia de potencia, PTU].** Green and Yellow each use their own fluid, reservoir and motor/pump. A shaft transmits torque in either direction. AUTO enables the solenoid path. Check for inhibitions before applying the 500 psi differential rule: powered cargo-door operation inhibits the PTU (ATA 29 p. 13), and the supplementary course notes (§2.7.4) also describe inhibition during engine starting without specifying the complete start logic. Blue has no PTU. An empty circuit cannot be refilled by the shaft.

$$\Delta p=|p_G-p_Y|$$

For Green and Yellow pressures $p_G,p_Y$ in psi, $\Delta p=|2{,}950-2{,}200|=750$ psi. With AUTO, no inhibit and fluid available, Green drives Yellow. With a cargo-door command the same calculation alone cannot predict transfer.

**Yellow sources and hardware.** Engine-driven pumps (EDPs) are **variable-displacement** pumps; each circuit (Green, Blue, Yellow) has an accumulator, and Green and Yellow also have **LAF accumulators** (pp. 2, 7). Yellow sources: Engine 2 EDP through its fire valve, electric pump [bomba eléctrica] commanded by ELEC PUMP or cargo controls, and hand pump for doors without electricity. Yellow supplies the **RH flap motor** (p. 13). Hydraulic fluid lubricates and cools the electric pump; check valves prevent reverse flow. In powered **door mode** the PTU is inhibited, Yellow leak measurement valve closes and SFCC2 is signalled to prevent flap motion. A pump selected from the cockpit alone does not establish this mode. Locate the hand lever, door selector and ground connections on Yellow, distinct from central filling on Green.

**Hydraulic ECAM symbols (p. 5) and equipment recognition (pp. 6, 14–16).**
- **Pump box:** green vertical line = pushbutton ON and normal pressure; amber horizontal bar = pushbutton OFF; amber `LO` = pushbutton ON with low pressure.
- **Fire valve circle:** green vertical line = open or not fully closed; amber horizontal bar = fully closed.
- **Reservoir warnings:** green normal level vs amber low level, `LO AIR PRESS` (low air pressure) and `OVHT` (reservoir overheat; electric pumps can also show `ELEC OVHT`).
- **Lines and hardware:** line markings show function, flow arrow and system code (**Green 1**, **Blue 2**, **Yellow 3**). Recognise the EDP inlet, pressure outlet, drain and quill gearbox drive; electric-pump cooling-air outlet and seal drain; and Yellow accumulator gas charging valve and pressure gauge.

Sources — ATA 29 pp. 2–9, 12–16. Engine-start PTU inhibition appears only in supplementary notes (§2.7.4) and Nov 2020 past paper p. 2.

## 3 · Blue, reservoir air and the RAT

**Blue AUTO logic.** With electrical power and ELEC PUMP in AUTO, any one suffices — an engine running, **both** nose strut uncompressed and APU electrical power, or BLUE PUMP OVRD selected. A parked aircraft on APU alone with compressed strut fails the second test. The self-lubricated electric pump supplies 3,000 psi with thermal protection at 165 °C. Blue supplies the **LH slat motor** and the **emergency generator motor** (p. 17). The reservoir has 8 L maximum, 6 L normal, 2 L low, low air warning at 30 psi. Return filter indication is at **29 psi** differential; electric-pump case-drain filter clogging indication is at **87 ± 8.7 psi** (**6 ± 0.6 bar**). Recognise Blue service suction, delivery, drain, depressurisation and RAT control panel connections (p. 19).

**Reservoir pressurisation [presurización].** Air keeps pump inlets supplied and limits cavitation. Normal source is engine 1 HP compressor **stage 8**, passing through a **65 psi restrictor** and pressure-reducing valve to 50 psi (deck rounds to 3.5 bar). Alternatives are the pneumatic network or ground air. Trace restrictor, reducer, fluid separator, individual non-return valves and each reservoir's **manual depressurisation valve** (p. 22). Each tank retains about 50 psi if supply is lost. This is the air pressure above fluid, far below pump delivery pressure.

**Ram air turbine [turbina de aire de impacto, RAT].** Left ventral fuselage. Either of two energised release solenoids can free a spring-loaded extension jack. The arm locks out and a proximity sensor reports position to ECAM. Recognise the RAT ejection jack, governor spring, bevel gearbox and hydraulic pump (p. 24). Two variable-pitch blades unload as speed rises to govern rotation in the stated 4,800–6,400 rpm band. Airflow → turbine → pump → Blue → hydraulic motor → emergency generator. Deployment alone proves neither pressure nor electrical connection. ATA 29 p. 23 gives **under 4.5 s** from command for RAT operation. ATA 24 p. 40 uses **10 s** for inverter support during deployment. Quote the page relevant to the question. The decks do not reconcile the two timings.

Sources — ATA 29 pp. 17–19, 22–24 and ATA 24 pp. 21–23, 40.

## 4 · Internal leakage and isolation

At steady conditions, return flow [caudal de retorno] combines demand and continuous internal leakage [pérdidas internas]. All flows below are in L/min.

$$Q_{ret}=Q_{demand}+Q_{leak},\qquad Q_{group}=Q_{before}-Q_{isolated}$$

At neutral, demand is zero but internal flow remains. With an external hydraulic cart, the flowmeter sits on the cart's **pressure-delivery connection** (indicating the flow needed to maintain pressure, which at steady neutral conditions gives the internal leakage rate while user return goes to the reservoir). Compare the whole circuit at neutral against **Yellow <10, Green <9, Blue <7.5 L/min**. Equality fails the printed strict limit. Close the leak measurement valve to isolate primary flight controls. Use the manual group cutoffs for right wing, left wing and tail and check the remaining central section.

**Acceptance criteria (p. 21).** Each hydraulic component type has its own maximum permitted internal leakage. An individual component's leakage must stay below its section limit, and the sum of component leakages must not exceed the whole-section limit. A whole-system limit is not a single actuator allowance. To confirm a defective servo, disconnect it and retest its hydraulic section; a return within limits confirms the servo as defective.

Example — Yellow returns 12.4 at neutral, then 8.1 with the suspect group isolated. $Q_{group}=12.4-8.1=4.3$ L/min. The initial result fails. The drop localises flow but cannot by itself identify a failed servo. Isolate the suspected servo and retest its section. A return within limits supports the diagnosis. High circulating leakage generates heat and reduces the flow available to users.

Sources — ATA 29 pp. 3–4, 13, 20–21.

## 5 · AC generation and bus ties

A bus [barra] distributes power. A closed contactor [contactor] connects a path. Trace **source → line contactor → bus → load**. AC [corriente alterna] is 115 V, 400 Hz in the distribution drawings. Each integrated drive generator (IDG) combines a constant-speed drive [accionamiento de velocidad constante, CSD] and a generator. Variable engine N2 via the accessory gearbox → constant 12,000 rpm → 400 Hz. A generator control unit (GCU) supervises each generator and its line contactor (GLC). The two main GCUs are interchangeable in the electronics bay behind the radome.

**IDG oil.** About 5 L in its own circuit. Scavenge pump → filter → fuel/oil cooler → deaerator → charge pump and relief. Diagram details (pp. 12–15): cooler bypass, filter bypass, pressure-differential indicator button, oil in/out temperature sensors, vent valve, pressure-fill port (limited to **40 psi**), overflow drain, sight glass and mechanical disconnect reset ring. Guarded IDG disconnect separates the drive mechanically; reset requires ground and engine stopped. GEN controls electrical connection through the GCU. The APU generator is driven directly at 24,000 rpm, shares APU gearbox oil and reports high temperature to the ECB, which can stop the APU.

**Solve each case** assuming healthy distribution and BUS TIE AUTO. The central tie has a bus tie contactor (BTC) on each side. The two IDGs never operate in parallel.

| Available and selected | AC BUS 1 | AC BUS 2 | BTC 1 / 2 |
|---|---|---|---|
| Both IDGs | GEN 1 | GEN 2 | open / open |
| GEN 1 and APU | GEN 1 | APU | open / closed |
| GEN 2 and APU | APU | GEN 2 | closed / open |
| Only GEN 1 or only GEN 2 | survivor | survivor | closed / closed |
| Only APU or full external feed with both engine GLCs open | common source | common source | closed / closed |

A lost generator opens its GLC. An available APU generator takes the vacant side. A lone engine generator carrying both sides sheds part of the galley load. BUS TIE OFF blocks the crossfeed. Normally AC BUS 1 (`1XP`) → AC ESS (`4XP`) → AC ESS SHED (`8XP`). AC BUS 2 (`2XP`) can supply AC ESS via the `AC ESS BUS SWITCHING CNTOR` (called `ESS AC TIE CNTR` on pp. 5 and 10; `AC ESS FEED ALTN`); separately, `AC ESS BUS EMER CNTR` connects emergency sources (`CSM/G` or static inverter) to `4XP`. Distinguish the static-inverter bus `AC STAT INV` (`901XP`) from `AC ESS` (`4XP`). Losing GEN 1 with a successful transfer leaves **BUS 1 live**. Do not equate it with a failed busbar. The deck shows AC ESS FEED ALTN without specifying an automatic transfer delay.

Sources — ATA 24 pp. 3–20, 45–46.

## 6 · External power and ground service

Ground power unit [grupo de potencia de tierra, GPU] → forward EXT PWR socket. **GPCU functions (p. 26):** energises aircraft circuits and protects the network, tests and self-monitors the system, and provides BITE. At the socket, green AVAIL means GPU connected with correct voltage. White NOT IN USE means disconnected from use and removable per the deck. LIGHT TEST checks lamps. Availability alone does not establish feed. Selected external power takes priority over APU generator connection on the ground.

- **Full aircraft** — external power contactor (EPC) closed, ties as required. With engines off, both main buses can be supplied.
- **Service only** — GRND SERVICE at the forward passenger entrance ceiling uses a tap **upstream** of the EPC. That tap supplies `AC GRD/FLT` and `TR2` in parallel, with `TR2` supplying `DC GRD/FLT` (p. 42). The normal main buses can stay dead.
- **Refuelling** — opening the refuelling panel enables the 28 V DC service supply or, with no other aircraft power, HOT BUS 1 (701PP) directly from battery 1. No need to energise both AC networks.

Sources — ATA 24 pp. 24–26, 41–45.

## 7 · DC buses and rectifier failures

A transformer rectifier [transformador rectificador, TR] takes 115 V, 400 Hz AC and supplies nominal 28 V DC [corriente continua]. All three TRs are interchangeable and operate when energised. Their internal logic opens the output contactor on overtemperature (171 °C) or output current $I<1$ A. **DC bus identifiers (pp. 5, 28, 30, 36, 39):** `DC BUS 1 = 1PP`, `DC BUS 2 = 2PP`, `DC BAT BUS = 3PP`, `DC ESS BUS = 4PP`, `DC ESS SHED = 8PP`, `HOT BUS 1/2 = 701PP / 702PP`.

| Condition | Main DC and DC BAT | DC ESS and its shed branch |
|---|---|---|
| Normal | AC 1 → TR1 → DC 1 → tie 1 → DC BAT. AC 2 → TR2 → DC 2. Tie 2 open. | DC BAT via ESS DC TIE |
| TR1 failed, AC intact | TR2 → DC 2 → tie 2 → DC BAT → tie 1 → DC 1 | AC 1 → ESS TR → DC ESS |
| TR2 failed, AC intact | TR1 can reach DC 2 through both ties (inferred from topology) | ESS TR is energised |
| Both main TRs lost | No normal rectification for DC 1/2 | ESS TR with valid AC |
| ESS DC TIE lost | Main TRs can still work | ESS TR bypasses lost tie |
| Emergency generator online | Main AC networks unavailable in this case | CSM/G → ESS TR → DC ESS |

ESS TR can take normal AC 1 or 2 under fault conditions or the emergency generator. It does not rebuild the two main DC buses. “DC BAT” names a bus, not proof the batteries are discharging.

**Ratings.** 200 A continuous, 300 A for at most 5 min, 500 A for 30 s, 1,000 A for 1 s. No-load voltage 30.2 V, loaded voltage 27.5 V at 200 A (use the deck value over rounded notes). For a DC output calculation use $P=VI$, where $P$ is watts, $V$ volts and $I$ amperes. At rated load $P=27.5\times200=5{,}500$ W. Do not multiply the no-load voltage by full-load current.

Sources — ATA 24 pp. 5, 27–32, 37–39. Power calculation uses the elementary DC identity.

## 8 · Batteries, static inverter and emergency sequence

**Battery charge limiters [limitadores de carga, BCL].** Each controls one battery contactor. Full batteries disconnect from the charging bus and reconnect for recharge. Each remains permanently on its own hot bus [barra caliente]. In emergency on the ground below 100 kt the batteries can supply DC BAT. They also support APU start on ground or in flight. The BCL manages BAT and RAT/EMER GEN fault indications, reports battery data to ECAM, and inhibits emergency APU start during RAT deployment and when gear is extended.

1. **Automatic release and generation logic (p. 23).** Automatic release = `(ADIRS 1 > 100 kt OR ADIRS 2 > 100 kt) AND AC BUS 1 OFF AND AC BUS 2 OFF`. Automatic release OR `HYD RAT MAN ON` drives **solenoid 1**; `EMER ELEC PWR MAN ON` drives **solenoid 2**. The emergency-generation request comes from the automatic signal or `EMER ELEC PWR MAN ON` (not from `HYD RAT MAN ON`) and passes through the **nose-gear-UP** switch (which `EMER GEN TEST` bypasses). A single IDG loss or APU-backed main buses do not trigger release.
2. **Battery bridge.** BAT 1 → static inverter [inversor estático] (`AC STAT INV = 901XP`) → single-phase 115 V, 400 Hz → AC ESS (`4XP`). BAT 2 → DC ESS (`4PP`). HOT 1 (`701PP`) and HOT 2 (`702PP`) remain connected. Page 36 highlights AC ESS, DC ESS and both SHED branches (`8XP`, `8PP`) with dashed battery paths, while the accompanying text confirms essential AC/DC supply without separately specifying SHED-load availability. Do not use the drawn template contactor symbols as evidence in either direction. Do not restore the full main networks.
3. **Generator available.** RAT → Blue → constant-speed motor/generator (CSM/G), supervised by a GCU → AC ESS and AC ESS SHED. ESS TR supplies DC ESS and DC ESS SHED. See pp. 22 and 39 together.
4. **Emergency gear extension** in this deck removes the CSM/G supply. Return to the battery paths. Separate this gear condition from the ground speed condition for DC BAT.

Other inverter uses include APU fuel pump for start, ignition during battery engine start, display supply during RAT transition and pushbutton supply on battery-only ground power. A TR converts in the reverse direction.

Sources — ATA 24 pp. 21–23, 33–40, ATA 29 p. 23. The two time references are discussed in section 3.

## 9 · Controls, tests and ECAM

Read **command → contactor → bus → indication**. Normal overhead [panel superior] **35VU** groups GEN, guarded IDG, APU GEN, BUS TIE, EXT PWR, AC ESS FEED, GALLEY and BAT 1/2 controls with individual battery voltages. BAT selected enables BCL control. GALLEY permits galley supply subject to shedding. Emergency electrical panel **21VU** (pp. 23, 44–46) houses `EMER GEN TEST`, `GEN 1 LINE` (`SMOKE`/`OFF`), `RAT & EMER GEN` red `FAULT`, and guarded `MAN ON`. On ECAM ELEC, follow lines and read generator load (%), voltage (V), frequency (Hz), IDG temperature (°C), TR and battery voltage/current (V/A). A voltage reading alone cannot prove connection. `MCDU SYSTEM REPORT / TEST · ELEC` lists `GPCU`, `GCU EMER`, `BAT CH LIM 1/2` and `TR 1/2/3` (p. 44).

| Emergency control | What the drawing shows |
|---|---|
| HYD RAT MAN ON | Releases through solenoid 1, also used by automatic deployment. No independent electrical start request from this button. |
| EMER ELEC PWR MAN ON (21VU) | Releases through solenoid 2 and requests emergency generation through the nose-gear-UP switch. |
| Guarded EMER GEN TEST (21VU) | Inhibits deployment, bypasses the nose-gear-UP switch and uses Blue electric pump pressure to turn the hydraulic motor. |
| RAT & EMER GEN red FAULT (21VU) | Generator unavailable. Does not isolate a unique cause. |

Two EGIUs collect indications over **ARINC 429** links and also report to **CFDIU** (p. 48). Channel 1 takes GEN 1 and GPCU, channel 2 takes GEN 2 and APU GEN. Corresponding SDACs (SDAC 1 and 2) pass data for ECAM. The drawing separates the warning path via FWC (master lights and sound) from display generation via DMC. Upper screen carries warnings and messages, lower screen the ELEC system page.

Sources — ATA 24 pp. 23, 44–48. **Final drill** — sketch normal power, erase one GLC, then restore it and erase TR1 instead. Explain why only the second case needs ESS TR when AC transfer works.
