# SRF • Exam 2 field guide

Study Units 3 and 4 first. The opening recap supports the calculations. The 15 January sitting includes the lab test. Practise all five labs alongside the theory. Page numbers refer to the course PDFs. Past format comes from the [2021 final analysis](https://sergiogd112.github.io/mq2-study-videos/rf-past-exams.html) and [school evidence](https://eseiaat.upc.edu/ca/lescola/qualitat/evidencies-aero-2022/estandard-6/e6-13-avaluacio-src220307_muea.pdf). Practise identifying a false statement, reading a plot, tracing a block diagram and solving a design from scratch.

Throughout, $\log=\log_{10}$, $c=3\cdot10^8$ m/s, $\lambda=c/f$ in metres for $f$ in Hz, $\omega=2\pi f$ in rad/s. Gains and losses inside products are linear power ratios. Convert using $g_{\rm dB}=10\log g$, $P_{\rm dBm}=10\log(P/1\,\mathrm{mW})$. Use $20\log$ for voltage ratios across equal resistances.

## Foundations • review

Revisit [propagation and modulation](https://sergiogd112.github.io/mq2-study-videos/rf-1-propagation-modulation.html), [noise and linearity](https://sergiogd112.github.io/mq2-study-videos/rf-2-noise-linearity.html) and [lines, Smith and matching](https://sergiogd112.github.io/mq2-study-videos/rf-3-lines-smith-matching.html). M1 pp. 42–64, M2 pp. 7–16,20–36, Matching_lumped_elements. The old final included two HF matches.

**Noise figure [figura de soroll].** $F=\mathrm{SNR}_{in}/\mathrm{SNR}_{out}$, $NF=10\log F$ dB, equivalent temperature $T_e=290(F-1)$ K. Available thermal noise $kTB$ W for $k=1.38\cdot10^{-23}$ J/K, temperature $T$ K and bandwidth $B$ Hz. For stage gains $G_i$ and factors $F_i$,

$$F=F_1+\frac{F_2-1}{G_1}+\frac{F_3-1}{G_1G_2}+\cdots,\qquad G=\prod G_i.$$

At 290 K the input noise floor in dBm is $N_i=-174+10\log B+NF$. For an arbitrary antenna temperature $T_A$ K, $N_o=kBG(T_A+T_e)$ W. Add gain in dB for output noise or required SNR in dB for input sensitivity [sensibilitat] $S_{\min}$. A passive loss before the LNA costs its loss in dB in overall NF at 290 K. Example with two 10 dB stages each at 2 dB NF, $F=1.585+0.585/10=1.6435$, $NF=2.16$ dB. At 3 MHz and 10 dB required SNR, $S_{\min}=-174+64.77+2.16+10=-97.07$ dBm.

**Linearity [linealitat].** Two tones create close products at $2f_1-f_2$ and $2f_2-f_1$. For per-tone input $P$ dBm and output fundamental-to-IM3 gap $\Delta$ dB, $IIP3=P+\Delta/2$, $OIP3=IIP3+G_{\rm dB}$. For stage input intercepts $I_i$ in mW, $1/I=1/I_1+G_1/I_2+G_1G_2/I_3+\cdots$. Convert output intercepts to input first. The 1 dB compression point is where actual gain has fallen by 1 dB. Cubic estimate $P_{1,\rm in}\simeq IIP3-9.6$ dBm. The course defines output dynamic range as $DR_{\rm out}=P_{1,\rm out}-N_o$ dB, while usable input dynamic range uses sensitivity, $DR_{\rm in}=P_{1,\rm in}-S_{\min}$ dB. Keep both limits at the same port.

**Matching [adaptació].** For load $Z_L$ and real reference $Z_0$ in ohms, $\Gamma=(Z_L-Z_0)/(Z_L+Z_0)$, reflected power fraction $|\Gamma|^2$, return loss $-20\log|\Gamma|$ dB, standing wave ratio [ROE] $(1+|\Gamma|)/(1-|\Gamma|)$. ROE 2 means $1/9$ reflected. On Smith, normalise $z=Z/Z_0$, invert to $y=1/z$ by moving diametrically across the chart. Add series reactance on constant resistance, shunt susceptance on constant conductance. Move clockwise towards generator, one turn per half guided wavelength. Lossless line length $\ell$, $\beta=2\pi/\lambda_g$ rad/m,

$$Z_{in}=Z_0\frac{Z_L+jZ_0\tan\beta\ell}{Z_0+jZ_L\tan\beta\ell}.$$

A quarter wave inverts to $Z_0^2/Z_L$. To match real $R_L$ to $R_0$, use a quarter-wave section of impedance $\sqrt{R_LR_0}$. For lumped shunt C at the load then series L towards the source, write $Y_L=g+jb$ in siemens. Require $\Re[1/(g+jb')]=R_0$.

$$b'=\pm\sqrt{g/R_0-g^2},\quad C=(b'-b)/\omega,\quad L=\frac{b'}{\omega(g^2+b'^2)}.$$

Check both roots and the signs of the required added susceptance and reactance. A shunt-C/series-L solution requires $b'-b>0$ and $b'>0$; otherwise change component types (negative reactance needs a capacitor, negative susceptance an inductor) or reverse the topology and solve the dual problem. Example $Z_L=100+j100\,\Omega$, $R_0=50\,\Omega$, 10 MHz gives $Y_L=5-j5$ mS, $b'=\sqrt{0.005/50-0.005^2}=8.66$ mS, $C=13.66\,\mathrm{mS}/\omega=217.4$ pF and $L=86.60\,\Omega/\omega=1.378$ µH. At twice the frequency both halve for unchanged load.

## Patterns and power • core

M3 pp. 3–16. An antenna [antena] converts guided waves to radiation and conversely. $Z_A=R_r+R_l+jX_A$ Ω separates radiation, dissipation and reactance. Conjugate match $Z_A=Z_g^*$ maximises accepted power. For peak open-circuit source voltage $V_g$ V, $P_{\rm rad}=|V_g|^2R_r/[8(R_r+R_l)^2]$ W at match. Radiation efficiency [rendiment] $\eta=R_r/(R_r+R_l)$ excludes mismatch.

**Read the plot first.** A radiation pattern [diagrama de radiació] can be isotropic in all directions or omnidirectional in just one plane. Find main, side and back lobes. Half-power beamwidth [amplada de feix] is the difference of the two −3 dB angles, half power or $1/\sqrt2$ field. First-null width uses the nearest minima. On p. 9, $\theta_R-\theta_L\approx15-(-15)=30^\circ$ and $40-(-40)=80^\circ$ respectively, by eye. Deeper, more distant minima give the wrong width.

For RMS fields $E$ V/m and $H$ A/m the outward component of $\Re(\mathbf E\times\mathbf H^*)$ is density $S$ W/m². At radius $r$ m integrate $P_{\rm rad}=r^2\int_0^{2\pi}\int_0^\pi S\sin\theta\,d\theta\,d\phi$. With normalised **power** pattern $p=S/S_{\max}$, directivity [directivitat], gain [guany] and effective aperture [àrea efectiva] are

$$D=\frac{4\pi r^2 S_{\max}}{P_{\rm rad}}=\frac{4\pi}{\int p\,d\Omega},\qquad G=\eta D,\qquad A_e(\theta,\phi)=\frac{G(\theta,\phi)\lambda^2}{4\pi}\ \mathrm{m^2}.$$

For conjugate matching and aligned polarisation, delivered load power is $P_{\rm load}=A_e S_{\rm incident}$; apply impedance and polarisation mismatch losses separately. M3 pp. 13–14. For azimuth symmetry $D=2/\int_0^\pi p(\theta)\sin\theta\,d\theta$. Constant pattern gives $2/2=1$. For $\sin^2\theta$, $2/(4/3)=1.5$. For $\sin^3\theta$, $2/(3\pi/8)=1.698$ or 2.30 dBi. Include the spherical Jacobian once. Square a field pattern first.

Polarisation [polarització] follows the electric field, linear, circular or elliptical. For ideal linear axes separated by $\psi$, multiply power by $\cos^2\psi$. Orthogonal linear or opposite circular hands ideally give zero. Circular into linear gives half power, a 3 dB loss.

## Antenna design • core

M3 pp. 17–47, M4 pp. 108–110. Size at band centre $f_c=(f_1+f_2)/2$. For pp. 19 and 23, $f_c=(118+136.975)/2=127.4875$ MHz. Use the tabulated exact half/quarter-wave reactances before tuning.

| Structure | Length and input with 3 Ω losses | Gain from $G_{\rm dBi}=D_{\rm dBi}+10\log\eta$ |
|---|---|---|
| Half-wave dipole [dipol] | $\lambda/2=1.177$ m total, $76+j42.5$ Ω | $2.16+10\log(73/76)=1.99$ dBi |
| Monopole [monopol] over ideal plane | $\lambda/4=0.588$ m, $39.5+j21.25$ Ω | $5.16+10\log(36.5/39.5)=4.82$ dBi |

Image current halves impedance and doubles directivity. A small dipole ($\lambda/50<\ell\le\lambda/10$, M3 p. 18) has $R_r=20\pi^2(\ell/\lambda)^2\ \Omega$, a $\sin^2\theta$ power pattern, $D=1.5$ (1.76 dBi) and $90^\circ$ HPBW. The half-wave dipole has $D=1.643$ (2.16 dBi) and $78^\circ$ HPBW; its exact pattern differs from the $\sin^3\theta$ approximation. Airframe reflections distort coverage. The deck's in-phase path criterion is $\Delta r=n\lambda$ when there is no extra reflection phase. Expect vertical blades for communications, horizontal V dipoles for VOR, sky view above for GPS, belly for altimeters, nose for weather radar and tail for HF. Loops and helices are wire antennas. A lens collimates radiation. Arrays trade steerability and directivity against feed complexity and bandwidth.

**Yagi–Uda, pp. 25–28.** One fed folded dipole, longer parasitic reflector behind, shorter directors ahead. Narrow band. Pick the table column by reference before multiplying each coefficient by $\lambda$. At 100 MHz **9.2 dBd** uses the 0.8 column. $\lambda=300/100=3$ m. Reflector, driven and three directors are $(.482,.47,.428,.423,.428)3=(1.446,1.410,1.284,1.269,1.284)$ m. Four $0.2\lambda$ gaps of 0.6 m give a 2.4 m boom. At 470 MHz **9.2 dBi** selects 0.4. $\lambda=300/470=0.6383$ m. $(.482,.47,.442)\lambda=(.308,.300,.282)$ m with two .128 m gaps and .255 m boom. The folded element uses the table's approximate .47 factor.

**Log-periodic [logoperiòdica], pp. 29–32.** All elements fed for broad coverage. Use the slide's length parameter $L_1=c/f_{\min}$ as printed. Do not silently substitute a physical half-wave length. For scale $\tau$, spacing factor $\sigma$ and apex half-angle $\alpha$,

$$N=\left\lceil1+\frac{\log(f_{\min}/f_{\max})}{\log\tau}\right\rceil,\quad L_n=L_1\tau^{n-1},\quad S_n=2\sigma L_n.$$

ILS 108–335 MHz, 7.5 dBi row gives $\tau=.824,\sigma=.146,\alpha=16.77^\circ$. $N=\lceil1+\log(108/335)/\log(.824)\rceil=7$. Lengths in metres from $300/108$ are 2.778, 2.289, 1.886, 1.554, 1.281, 1.055, .869. Index each gap by its longer element. $S_1$ through $S_6=.292L_n$ give .811, .668, .551, .454, .374, .308 m. State your indexing.

**Dish [reflector parabòlic], pp. 33–38.** A broadband horn [botzina] can feed it. With aperture efficiency $\eta_a$, diameter $d$ m and area $A$ m²,

$$G=4\pi A\eta_a/\lambda^2=\eta_a(\pi d/\lambda)^2,\quad \mathrm{HPBW}\simeq70\lambda/d\ \text{degrees}.$$

At 10 GHz, 1 m and 55%, $G=.55(\pi/.03)^2=6031=37.80$ dBi, width $70(.03)=2.1^\circ$. Invert a measured width using $d/\lambda=70/\mathrm{HPBW}$. Horns (p. 36) typically provide 10–20 dBi and wide bandwidth (no resonant elements). A waveguide-fed slotted array produces a narrow pencil beam; more slots increase gain, feed position controls impedance, and a slot has a dipole-like pattern with orthogonal polarisation.

**Rectangular patch [antena de pegat], pp. 39–42.** Thin metal over grounded substrate: low profile and cheap, but low power handling, high Q, narrow band and relatively low efficiency. With substrate thickness $h$ (slide $d$), relative permittivity $\epsilon_r$, free-space wavelength $\lambda$ and consistent lengths,

$$W=\frac{\lambda}{2}\sqrt{\frac{2}{\epsilon_r+1}},\quad \epsilon_e=\frac{\epsilon_r+1}2+\frac{\epsilon_r-1}{2\sqrt{1+12h/W}},$$
$$\Delta L=.412h\frac{(\epsilon_e+.3)(W/h+.264)}{(\epsilon_e-.258)(W/h+.8)},\quad L=\frac{\lambda}{2\sqrt{\epsilon_e}}-2\Delta L,$$
$$Z_a\simeq90\frac{\epsilon_r^2}{\epsilon_r-1}(L/W)^2\ \Omega,\qquad\frac{\Delta f}{f_0}\simeq\frac{16}{3\sqrt2}\frac{\epsilon_r-1}{\epsilon_r^2}\frac{Lh}{\lambda W}.$$

At $f_0=4.3$ GHz, $\epsilon_r=4.5$, $h=1.6$ mm, $\lambda=300/4.3=69.77$ mm. $W=34.88\sqrt{2/5.5}=21.04$ mm, $\epsilon_e=4.015$, $\Delta L=.728$ mm per edge, $L=34.88/\sqrt{4.015}-1.456=15.95$ mm. $Z_a\approx299.5$ Ω, fractional bandwidth .01134 or 1.13% (49 MHz for ROE below 2). The slide gives $D\simeq6.6$ (linear, the same as 8.2 dBi) for $W\ll\lambda$, $8W/\lambda$ for $W\gg\lambda$. At $W/\lambda=.30$ use the small-width value only as a rough estimate.

## Links and echoes • core

M3 pp. 48–55, M4 pp. 90–93. Free-space far-field link [radioenllaç] with matched, aligned antennas, powers $P_t,P_r$ W, gains $G_t,G_r$, range $R$ m. Multiply incident density $P_tG_t/(4\pi R^2)$ by receive aperture. Equivalent isotropically radiated power $\mathrm{EIRP}=P_tG_t$ W.

$$P_r=P_tG_tG_r\left(\frac{\lambda}{4\pi R}\right)^2,\quad L_0=20\log\frac{4\pi R}{\lambda}\simeq32.5+20\log f_{\rm MHz}+20\log R_{\rm km}.$$
$$P_r[\mathrm{dBm}]=P_t[\mathrm{dBm}]+G_t[\mathrm{dBi}]+G_r[\mathrm{dBi}]-L_0-L_{\rm extra}.$$

Losses in dB are positive here. Margin [marge] $M=P_r-S_{\min}$ dB must be nonnegative. A more negative threshold is better.

- **Range, p. 49.** $R_{\max}=\lambda\sqrt{P_tG_tG_r/S_{\min}}/(4\pi)$ using watts. At 10 GHz, 1 W, two 30 dBi antennas and −50 dBm, $R=.03\sqrt{1\cdot10^3\cdot10^3/10^{-8}}/(4\pi)=23.87$ km. Rounded constant 32.5 gives 23.71 km.
- **Threshold, p. 49.** At 6 km and 2450 MHz, $L_0=32.5+20\log(2450\cdot6)=115.85$ dB. $P_r=10\log25+2(2.15)-115.85=-97.57$ dBm. Require this or lower.
- **Rain, p. 50.** At 5 GHz, 10 km, 50 mW, $P_r=10\log50+4.30-126.48=-105.19$ dBm dry. Read the second-highest rain curve at 100 mm/h, approximately .3 dB/km. $L_{\rm extra}=\gamma R_{\rm km}\approx.3(10)=3$ dB, so require about **−108.2 dBm**. A graph reading of .32 gives −108.4. The adjacent zenith plot is total dB. Do not multiply it by distance or assume a zenith path.

**Monostatic radar [radar monoestàtic].** Radar cross section [secció radar] $\sigma=4\pi R^2|E_{\rm scattered}/E_{\rm incident}|^2$ m² varies with aspect and frequency. $\sigma_{\rm dBsm}=10\log(\sigma/1\,\mathrm{m}^2)$. There are two spreading legs. For the same antenna gain $G$ both ways and extra one-way loss factor $L_t\ge1$,

$$P_r=\frac{P_tG^2\lambda^2\sigma}{(4\pi)^3R^4L_t^2},\qquad R_{\max}=\left(\frac{P_tG^2\lambda^2\sigma}{(4\pi)^3 S_{\min}L_t^2}\right)^{1/4}.$$

M3 p. 55. $P_r=100(10^3)^2(.125)^2(140)/[(4\pi)^3(1000)^4(\sqrt{10})^2]=1.10\cdot10^{-8}$ W or **−49.58 dBm** at 2.4 GHz. Equivalent dB sum $P_t+2G+2A_{fs}+G_{tar}-2L_t$ uses $A_{fs}=-L_0$ and $G_{tar}=10\log(4\pi\sigma/\lambda^2)$. Count 5 dB twice. Doubling range costs 12.04 dB in radar, 6.02 dB in Friis.

## Filters and amplifiers • core

M3 pp. 56–64. Draw **antenna → band filter (BPF1) → low-noise amplifier [amplificador de baix soroll] → image filter (BPF2) → first mixer + LO1 → channel filter (BPF3) → second mixer + LO2 → second channel filter (BPF4) → IF amplifier → detector → audio**. Early selectivity keeps blockers out, early low-noise gain controls cascade noise. Automatic gain control feeds a level estimate back to gain stages. A high first IF helps image rejection, a lower final IF helps channel selection. Recognise BJT and CMOS LNA schematics on p. 64.

| Filter [filtre] | Deck range | Recognition |
|---|---|---|
| Lumped LC | 1 kHz–2 GHz | Cheap, parasitics limit high-frequency use |
| Monolithic ceramic | up to 5.8 GHz | Small RF band-pass |
| Surface acoustic wave (SAW) | 20 MHz–2.4 GHz | Piezoelectric, sharp selectivity |
| Distributed | 500 MHz–40 GHz | PCB line dimensions scale with wavelength |

**Band-pass [passabanda], pp. 59–61.** One LC pair counts as one pole in the deck's convention. Identify a branch by $f_0=1/(2\pi\sqrt{LC})$ Hz for H and F. Given edge frequencies $f_1,f_2$ Hz, $B=f_2-f_1$, $f_0=\sqrt{f_1f_2}$ and termination $R_0$ Ω, design the series arm and parallel tank of one half-section.

$$L_s=\frac{R_0}{2\pi B},\quad C_s=\frac{B}{2\pi R_0 f_1f_2},\quad L_p=\frac{R_0B}{2\pi f_1f_2},\quad C_p=\frac1{2\pi R_0B}.$$

For six poles, $f_1=525-50=475$ MHz, $R_0=50$ Ω. $L_s=50/(2\pi\,50\cdot10^6)=159.15$ nH, $C_s=.638$ pF, $L_p=1.596$ nH, $C_p=63.66$ pF. Mirror and join half-sections. The six successive arms in p. 61 are **S, 2P, 2S, 2P, 2S, P**. Joined series means $2L_s,C_s/2$ (318.3 nH, .319 pF). Joined shunt means $L_p/2,2C_p$ (.798 nH, 127.3 pF). All resonate at 499.37 MHz. Rounding accounts for the diagram values. A diplexer [diplexor] routes distinct bands from a common port. A radar duplexer shares an antenna between transmit and receive.

**Transducer gain [guany de transducció], p. 63.** $G_T$ compares load power with available source power. With dimensionless scattering parameters $S_{ij}$ and source, load and input reflections,

$$G_T=\frac{1-|\Gamma_S|^2}{|1-\Gamma_{in}\Gamma_S|^2}|S_{21}|^2\frac{1-|\Gamma_L|^2}{|1-S_{22}\Gamma_L|^2},\quad \Gamma_{in}=S_{11}+\frac{S_{12}S_{21}\Gamma_L}{1-S_{22}\Gamma_L}.$$

The final factor is $G_L$ even where the slide repeats $G_T$. For unilateral $S_{12}\approx0$, $\Gamma_{in}\approx S_{11}$. With both terminations matched to the reference, $G_T=|S_{21}|^2$. For magnitude 4, $4^2=16$ linear or $20\log4=12.04$ dB. No need to assume unilateral operation.

## Conversion • core

M3 pp. 65–72. A mixer [mesclador] multiplies radio frequency (RF) by local oscillator (LO). $\cos a\cos b=[\cos(a-b)+\cos(a+b)]/2$. Select sum for upconversion or difference for intermediate frequency [freqüència intermèdia]. Recognise simple switch, diode (with diplexing coupler and RF choke), FET, and single- and double-balanced CMOS mixer schematics (pp. 71–72); balancing helps cancel feedthrough.

$$f_{IF}=|f_{RF}-f_{LO}|,\qquad f_{LO}=f_{RF}\pm f_{IF},\qquad f_{\rm image}=2f_{LO}-f_{RF}.$$

The positive mirror about LO is the image [freqüència imatge] for ordinary difference conversion. **Reject it before mixing.** At 869–894 MHz and 87 MHz IF, $869-87$ to $894-87=782$–807 MHz for low injection and $869+87$ to $894+87=956$–981 MHz for high. High-side image $869+174$ to $894+174=1043$–1068 MHz lies outside the passband. The 30 kHz channel width does not set the image offset.

- Conversion gain $G_c=10\log(P_{IF}/P_{RF})$ dB. Conversion loss $L_c=-G_c$ in dB by the power ratio on p. 67. Ignore the inconsistent extra logarithm there. Isolation [aïllament] $I_{a\to b}=P_{a,\rm drive}-P_{b,\rm leak}$ in dB, both dBm at the **same drive frequency**. For RF −20 dBm, IF −27 dBm and +7 dBm LO leaking at −43 dBm, $G_c=-27+20=-7$ dB and $I=7+43=50$ dB.
- When noise from two equal bands folds onto one wanted sideband, $F_{\rm SSB}=2(1+T_e/T_0)$, $T_0=290$ K. Ideal 0 dB intrinsic becomes 3.01 dB single-sideband NF. Image rejection changes that assumption.
- **Coherent DSB, p. 70.** Let $V_U,V_L$ be in-phase peak sideband voltages at $\omega_{LO}\pm\omega_{IF}$, $V_{LO}$ peak oscillator voltage, $K$ multiplier coefficient in V⁻¹ and $R$ load Ω. Each product leaves half its peak product after low-pass filtering. The two difference cosines coincide.

$$v_o(t)=\frac{KV_{LO}}2(V_U+V_L)\cos\omega_{IF}t,\quad P_o=\frac{K^2V_{LO}^2(V_U+V_L)^2}{8R}.$$

For $K=1$, $V_{LO}=2$ V, $V_U=V_L=.1$ V and $R=50$ Ω, $P_o=4(.2)^2/(8\cdot50)=.4$ mW. Add coherent voltages before squaring. Independent noise powers add directly.

## Voice and messaging • core

M4 pp. 3–37. Match service, path, modulation and blocks.

- **HF.** The aircraft radio range on p. 5 is 2–30 MHz (deck example range 500–2500 km). Ionospheric hops cover long oceanic routes; choose between LUF (2–6 MHz) and MUF (8–20 MHz) [freqüències utilitzables] as time and season change. Upper single sideband [banda lateral única] saves power and bandwidth. Microphone → balanced modulator (carrier suppressed about 30 dB, both sidebands) → filter one sideband → translate → driver and power amplifier → coupler → tail notch. Reinsert a carrier for detection. Roughly 7 kHz DSB becomes 3.5 kHz SSB, with a 3.4 kHz filter drawn on p. 8. **SWR plots (pp. 17–18):** mark the specified ROE limit on the graph. The bare notch has its minimum near 21 MHz and stays below ROE 2 for roughly 17–25 MHz by eye; the coupler uses ROE feedback to retune L and C and widens usable coverage (below ROE 2 across roughly 3–25.5 MHz). Distinguish the plotted frequency span from the acceptable bandwidth.
- **SELCAL [trucada selectiva].** Two simultaneous tones for 1 s, gap .2 s, second pair for 1 s. Use p. 9 as a lookup. On p. 10, $(312.6,977.2)$ Hz maps to AM and $(346.7,977.2)$ to BM, hence **AM–BM** by literal lookup. M repeats in the supplied example. Treat this as a decoding exercise. HFDL uses PSK at 300, 600, 1200 or 1800 bit/s with frequency division for access and time division for individual channels.
- **VHF.** Band 30–300 MHz, voice service 118–137 MHz. Direct line of sight [línia de visió]. With ground height neglected use the deck model $d_{\rm nmi}=1.1\sqrt{h_{\rm ft}}$. Invert before converting. M4 p. 20 gives $h=(125/1.1)^2=12\,913$ ft or 3936 m. For the plot, $d_{\rm km}=1.852(1.1)\sqrt{h_{\rm m}/.3048}$. Points $(150,45.2),(300,63.9),(1500,142.9),(3000,202.1),(5000,260.9)$ give a concave-down curve. Four times the height doubles reach.
- **Voice AM.** Full carrier, two sidebands, occupied width about 7 kHz. Channel count $N=(f_{\max}-f_{\min})/\Delta f$ for a half-open grid. $19000/25=760$ or $19000/(25/3)=2280$ nominal slots, excluding no reservations. Narrow spacing needs better adjacent-channel rejection. Modulation depth [índex de modulació] $m=A_m/A_c=(V_{\max}-V_{\min})/(V_{\max}+V_{\min})$ from envelope extrema for ordinary AM up to unity. Excess drive risks distortion and splatter. Compression raises quiet speech relative to peaks. Squelch [silenciador] gates receive audio without a signal.
- **Data.** ACARS carries ASCII text operational reports (80% AOC), weather and ATC (20%) messages over VHF (European primary example 131.725 MHz), HF or satellite. Classic ACARS 2.4 kbit/s versus VDL Mode 2 at 31.5 kbit/s on 25 kHz, CSMA access. Differential eight-phase modulation (D8PSK, pulse-shaped I/Q branches with quadrature carriers) gives $\log_2 8=3$ bits per symbol and $R_s=R_b/3=10.5$ kbaud. The voice AM description does not specify the VDL2 waveform.

## Audio and distress • core

M4 pp. 38–48,61–62. Practise routing a signal from its source to its destination.

- Flight interphone [intercomunicador] connects microphones, headsets and speakers to selected radios and navigation receivers. Select receive audio independently of microphone destination. Push-to-talk keys transmission. Separate passenger address, service, cabin and ground calls.
- Cockpit voice recorder [registrador de veu] stores multiple audio channels in protected memory. The deck example keeps about 120 minutes, with test, monitor and a 37.5 kHz acoustic underwater locator. This duration describes the course example only.
- Emergency locator transmitter [radiobalisa d'emergència] sends a phase-modulated **406 MHz** identity burst through Cospas-Sarsat. Satellite → local user terminal (LUT) → mission control centre (MCC) → rescue coordination. Low orbit enables Doppler location. Geostationary relay provides coverage without the same pass Doppler. Local homing uses **121.5 MHz AM**. The p. 40 schematic doubles 121.5 to 243 MHz in a second branch. Do not mix the acoustic pinger, local homing and satellite alert.

## Satellites and connectivity • core

M4 pp. 49–60. Cabin devices → Wi-Fi access point → onboard gateway → air-to-ground cell or satellite → ground network. Losing the external route can leave local Wi-Fi running. For the SATCOM [comunicació per satèl·lit] diagram, aircraft earth station and satellite data interface → L band (about 1.53–1.66 GHz) → relay → C band (4–6 GHz) → ground earth station. Both legs require line of sight. Broadband examples also use Ku/Ka. HF uses the ionosphere instead.

**GNSS [navegació per satèl·lit].** Timed signals provide pseudoranges. In the simplified timing model $\rho_i=c\Delta t_i=r_i+c\,\delta t$ m, with geometric range $r_i$ and clock bias $\delta t$ s. Four independent observations solve three coordinates plus clock. This is the geometry behind the deck's “triangulation”. Learn the course designs, not live constellation counts.

| Family | Deck architecture | Signal to recognise |
|---|---|---|
| GPS | 24 in 6 planes, 20 200 km, about 12 h | CDMA, standard C/A and precise P. L1 1575.42 MHz QPSK (~20 MHz), L2 1227.60 MHz BPSK or QPSK (~20 MHz). |
| Galileo | 30 in 3 planes, 23 616 km | E1 1575.42 MHz BOC(1,1) (~24 MHz), E5A-B 1191.795 MHz Alt-BOC(15,10) (~51 MHz). Open, safety, commercial and regulated service labels in deck. |
| GLONASS | 24 in 3 planes, 19 100 km | Legacy FDMA separates carriers, BPSK. M4 p. 60 repeats Galileo frequencies despite the distinct bands plotted on p. 54. Use the architecture and flag the table conflict. |

M4 p. 59. Active/passive antenna → dual-gain LNA → SAW filter → RF amplifier → RF mixer (+ LO from PLL/divider/16.368 MHz Xtal clock) → LC filters → IF amplifier (**20.46 MHz**) → **1-bit A/D** (clock 16.368 MHz, data ~4 MHz) → digital I/Q mixer (SIN/COS map + NCO carrier) → correlator. Sharing a centre frequency does not imply sharing a code.

## Navigation and approach • core

M4 pp. 64–89. For each system identify what the receiver actually compares.

- **ADF [radiogoniòmetre].** Nondirectional beacon (NDB), receiver 190–1750 kHz. Electronically rotated loop has opposing nulls. A loop alone leaves a 180° ambiguity. A sense aerial provides a directional reference. The broader receiver range is different from the beacon allocations on p. 3.
- **VOR [radiofar omnidireccional].** 108–117.95 MHz, 50 kHz grid shared in part with ILS. Horizontal V dipole → superheterodyne → AM detector → direct 30 Hz path and 9.96 kHz subcarrier path through limiter and FM discriminator → compare two 30 Hz phases. Zero at magnetic north. A radial is **from** the station. A lag $\Delta t$ s gives $\phi=360^\circ(30)\Delta t$ modulo 360°, e.g. $360(30)/120=90^\circ$. Page 68 labels the reference AM and variable FM. The conventional rotating-pattern description on pp. 70–71 gives variable AM and reference via FM. State which diagram you use.
- **DME [equip mesurador de distància].** 960–1215 MHz. Aircraft interrogates, ground transponder replies. On p. 74 follow the bottom antenna through TX/RCV duplexer, RF diplexer, 962–1213 MHz tunable preselector (BF1 → LNA → BF2) and synthesiser-driven mixer to DME IF. The p. 76 transponder receives 1025–1150 MHz (−94 dBm sensitivity), decodes X/Y interrogation pulse-pair spacings of **12 / 36 µs**, transmits X/Y reply spacings of **12 / 30 µs**, and lists adjustable TXP dead time 50–150 µs (distinct from a problem's reply delay). Slant range [distància obliqua] $s=c(t_{\rm elapsed}-t_{\rm reply})/2$, seconds to metres. Horizontal distance $x=\sqrt{s^2-h^2}$ for height difference $h$ in matching units. At station overhead the indication is height. M4 p. 75 shows about 13 nmi slant at 12 000 ft and 12.8 nmi horizontal.
- **ILS [aterratge instrumental].** Localizer [localitzador] 108–112 MHz lateral, glide slope [senda de planatge] 328.6–335.4 MHz vertical, nominal 3°. Detect AM, isolate 90 and 150 Hz tones and compare depths. Use the deck's $\mathrm{DDM}=m_{150}-m_{90}$, dimensionless. At .24 and .16, $.24-.16=+.08$, so 150 dominates. Equality means centred. Page 78 says 90 right and 150 left, p. 80 says 90 down and 150 up, while the p. 80 drawing puts 90 above and 150 below (independently confirmed on p. 81: $m_{90}>m_{150}$ above, $m_{150}>m_{90}$ below). Specify viewpoint and distinguish position from correction. Use the given sketch and avoid deriving a universal steering command from that wording.
- **Marker beacons [radiobalises]** transmit upward at 75 MHz. Outer, middle, inner correspond to blue 400 Hz, amber 1300 Hz, white 3000 Hz.
- **Radio altimeter [radioaltímetre].** Sweep 4.2–4.4 GHz, mix terrain echo with transmit sample, low-pass and count beat. For linear slope $k_f$ Hz/s and negligible Doppler, $\tau=2h/c$, $f_b=|k_f|\tau$, $h=cf_b/(2|k_f|)$. M4 p. 84 mentions 50 MHz but draws a 50–300 Hz sweep generator. Keep frequency excursion distinct from sweep repetition. No unique slope follows from that text.
- **MLS [aterratge per microones].** Two scanning beams measure azimuth and elevation, supporting curved approaches. 5031–5090.7 MHz, 200 channels spaced 300 kHz. From the TO and FRO passage interval $t$ s, reference separation $T_0$ s and scan speed $\omega$ in degrees/s, $\theta=(T_0-t)\omega/2$. Example $(.010-.008)4000/2=4^\circ$. Time separation encodes angle, whereas ILS compares depth.

## Radar and surveillance • core

M4 pp. 63,90–107. Distinguish an echo from a reply and an unsolicited broadcast.

**Pulse radar [radar polsat].** Generic pulse radar (p. 94): pulse generator → transmitter → T/R switch → antenna; receive path is T/R switch → LNA → mixer → IF amplifier → detector → video amplifier → display. The weather-radar block diagram (p. 99) specifically shows duplexer → limiter → mixer → first and second IF amplifiers. Clutter is unwanted scene return, interference comes from other signals, jamming is intentional. A threshold tests detectability. Timing tests whether that return is assigned to the correct pulse.

$$R=c\Delta t/2,\quad T_r=1/\mathrm{PRF},\quad R_{\rm un}=cT_r/2,\quad \Delta R\simeq c\tau/2,\quad P_{\rm avg}=P_{\rm peak}\tau\,\mathrm{PRF}.$$

Time in seconds, repetition frequency in Hz, distances in metres, powers in W. For simple uncompressed pulses of width $\tau$, transmit blanking leaves the receiver blind from zero range out to $\approx c\tau/2$ (plus switch recovery time). With PRF 1 kHz and width 2 µs, $R_{\rm un}=3\cdot10^8/2000=150$ km, $\Delta R=3\cdot10^8(2\cdot10^{-6})/2=300$ m. A 170 km return can appear at 20 km. Longer pulses give more energy at fixed peak power and coarser resolution.

**Doppler.** $f_d=2v f_0\cos\theta/c$ Hz for total speed $v$ m/s, carrier $f_0$ Hz and angle $\theta$ between velocity and line of sight. With closing positive, $2(150)(10^{10})\cos60^\circ/(3\cdot10^8)=5000$ Hz. Cross-track motion gives zero. Primary ATC radar [radar primari] measures range and azimuth without identity. **Primary radar datasheet (p. 97):** S band 2.7–2.9 GHz, 19.2 kW peak, 34.5 dB low-beam / 32.5 dB high-beam gain, NF 2.35 dB, sensitivity −108 dBm (short 1.2 µs) / −126 dBm (long 60–90 µs), dynamic range 84 dB at signal processor input. Maximum effective area uses lowest frequency (2.7 GHz, $\lambda=0.1111$ m) and highest gain (34.5 dBi, $G=2818.4$): $A_e=G\lambda^2/(4\pi)=2818.4(0.1111)^2/(4\pi)=2.77\ \mathrm{m^2}$. A −130 dBm signal misses both thresholds; under the 2021 exam's common-reference assumption, $-126+84=-42$ dBm. Weather radar uses C (4–8 GHz, better precipitation penetration) or X (8–12.5 GHz on p. 98, narrower beam at equal diameter). The deck gives 1–25 µs pulses, 200–300 nmi. A narrower beam improves angular resolution.

**SSR [radar secundari].** Ground interrogates at 1030 MHz, aircraft replies at 1090 MHz. Mode A identification code (P1–P3 spacing 8 µs), Mode C altitude (21 µs), side-lobe suppression pulse P2, and Mode S selective address and data (8.0 µs preamble plus 56 or 112 µs data block, p. 102). Azimuth comes from the ground system. ADS-B broadcasts derived position, altitude and speed without waiting for interrogation, at 1090 or 978 MHz. It supplies surveillance information. The “collision avoidance” heading on p. 63 does not make it a resolution advisory.

## Laboratory interpretation • core, labs 1–5

Practise explaining readings and changing one parameter. The five current lab sheets differ from the historical lab questions.

1. **Propagation [propagació], Lab 1 §§1.1–1.7.** At fixed gains compare $20\log(f_2/f_1)$ dB at equal range. Add rain (power law $\gamma_R=kR^\alpha$ dB/km, 1–100 GHz over 10 km, horizontal polarisation, 0° elevation), snow (1–100 GHz over 10 km, liquid equivalent), fog (10–100 GHz at 5°C, liquid water density g/m³) and gas losses in dB. Compare rain at the actual maximum ranges of MLS, weather radar and ASDE-3. Distinguish specific attenuation in dB/km from total dB. Inspect gas peaks near 22 GHz (water vapour) and 60 GHz (oxygen) and compare sea level with 35 000 ft cruise.
2. **Multiplexing [multiplexació], Lab 2 §§1–11.** Compare time trace with FFT. For single-tone AM, sidebands $f_c\pm f_m$ each have voltage $mA_c/2$. At 100 and 400 kHz with 10 kHz audio, see 90,100,110 and 390,400,410 kHz. With $m=.5$, each sideband is $20\log(.25)=-12.04$ dBc. Ideal width $2f_m=20$ kHz. FM index $\beta=\Delta f/f_m$, Carson width $2(\Delta f+f_m)=40$ kHz at 10 kHz deviation. Leave guard space. FSK switches frequencies, ASK amplitude, BPSK and QPSK phase. FSK rate alone does not determine occupied width. Note a copy-paste typo in Lab 2 §9: it prints "Modulación: FM" under the FSK frequency-measurement heading.
3. **Reflectometry [reflectometria], Lab 3 §§1–13, Lab3_TDR_1–2.** Distinguish two waveforms on a lossless line with matched source: for a **sustained step** (Lab3_TDR_1), the scope displays the algebraic sum $E_i+E_r$ (ideal open doubles to $2E_i$, short cancels to 0); for a **pulse shorter than the round trip** (bench 2.5 MHz, 20% duty → 80 ns pulse vs 121.2 ns round trip on 12 m RG-58 at $0.66c$), the echo arrives after the incident pulse ends (open gives a separate positive pulse, short a separate negative pulse, 50 Ω no echo). In either case $\Gamma=E_r/E_i$, $Z_L=Z_0(1+\Gamma)/(1-\Gamma)$. One delay measures $\Delta t=2\ell/v_p$, so timing gives $\ell=v_p\Delta t/2$ with known $v_p$, or $v_p$ and $\epsilon_r=(c/v_p)^2$ with known $\ell$ on a homogeneous nonmagnetic TEM line (18 m, 180 ns → $v_p=2\cdot10^8$ m/s, $\epsilon_r=2.25$). **Two cascaded lossless lines** ($Z_1\to Z_2\to Z_L$, Lab3_TDR_2): $\Gamma_1=(Z_2-Z_1)/(Z_2+Z_1)$, $\Gamma_2=(Z_L-Z_2)/(Z_L+Z_2)$, junction transmission product $(1+\Gamma_1)(1-\Gamma_1)=1-\Gamma_1^2$. First junction echo is $E_{r1}=\Gamma_1 E_i$ (distance $2\ell_1$); first far-end echo is $$E_{r2}=(1-\Gamma_1^2)\Gamma_2 E_i,\qquad \Gamma_2=\frac{E_{r2}}{(1-\Gamma_1^2)E_i}$$ at distance $2(\ell_1+\ell_2)$. Example ($50\to 75\to 100\ \Omega$, $E_i=1$ V): $\Gamma_1=0.2$, $\Gamma_2=1/7$, so $E_{r1}=+0.20$ V and $E_{r2}=(1-0.04)(1/7)=+0.137$ V. **ADS simulation (Figs. 1–2):** both cables have $L=15$ m, $\epsilon_r=2.3$ ($v_p=c/\sqrt{2.3}=1.978\cdot10^8$ m/s, round trip $151.7$ ns); with $Z_0=138\log_{10}(R_i/A)/\sqrt{\epsilon_r}$ and $A=0.415$ mm, $R_i=1.475$ mm gives $50.1\approx50\ \Omega$ and $R_i=2.765$ mm gives $74.9\approx75\ \Omega$. Loads tested: $0,\ \infty,\ 27,\ 100\ \Omega$ on cable 1, then $25,\ 100\ \Omega$ on cable 2.
4. **Antennas, Lab 4.** Check 110 MHz Yagi directivity target 12 dBi and resonance separately. For the 108–118 MHz V dipole check $20\log|S_{11}|<-10$ dB across the band (under 10% reflected power) alongside the 3 dBi goal, then repeat with a plane reflector and compare matching, forward directivity and back radiation. For the z-axis dipole-fed 1.2 m dish at 3.5 GHz ($F=0.3d=0.36$ m), read impedance bandwidth, $\mathrm{HPBW}\simeq 70\lambda/d=70(0.0857)/1.2=5.0^\circ$, and aperture efficiency $\eta_a=G_{\rm linear}(\lambda/(\pi d))^2$.
5. **Coverage [cobertura], Lab 5 §§1–3, solution pp. 1–12.** Compare free space, terrain-sensitive Longley–Rice and empirical close-in predictions at 131 MHz (50 W, 3 m TX, 10 m isotropic RX, −110 dBm threshold) and 3 GHz. In the solution tables (pp. 4, 9), parabolic dish diameter drops from $2(11.4425)=22.89$ m at 131 MHz to $2(0.4997)=1.00$ m at 3 GHz. Isotropic Longley–Rice margins are 39.88 dB (131 MHz) and 30.26 dB (3 GHz); isotropic close-in margins are 28.69 dB and 1.91 dB (p. 4 gives −81.31 dBm while the p. 5 map rounds to −81.2 dBm). Fixed-gain free-space loss jumps by $20\log(3000/131)=27.2$ dB, which cannot simply be applied to Longley–Rice or close-in. Compare isotropic, dipole and parabolic antennas in the actual link direction.

### What to read on each lab output

| Lab | What was varied | What to conclude |
|---|---|---|
| 1 • MATLAB propagation | Compare 1, 10 and 100 km at 535 kHz, 118.625 and 978.31 MHz, then 5.031, 9.375 and 17.7 GHz. Sweep rain (2.5–150 mm/h) and snow over 10 km (1–100 GHz), fog at 5°C (10–100 GHz), and gas (sea level vs 35 000 ft). | Each distance decade adds 20 dB free-space loss. In the power law $\gamma_R=kR^\alpha$, $R$ is in mm/h and horizontal polarisation at 0° elevation is generally worse. Compare rain at max ranges of MLS, WR and ASDE-3. Snow uses liquid equivalent (rain proxy overestimates). Fog uses water density in g/m³. Gas shows 22 GHz (H₂O) and 60 GHz (O₂) peaks. |
| 2 • Two generators and a BNC tee | First view each generator, then the sum. Hamming FFT, 500 kHz span about 250 kHz. FSK settings 150 and 450 kHz, 10 kHz switching rate (ignore "FM" typo in §9). | Locate each carrier cluster separately. AM changes envelope, FM varies instantaneous frequency continuously, FSK steps between tones. For occupied widths $B_1,B_2$ allow at least $(B_1+B_2)/2$ centre spacing plus practical guard. Distinct carriers alone do not guarantee isolation. |
| 3 • RG-58, unknown cable and ADS | 2.5 MHz, 20% duty gives 400 ns period and 80 ns pulse (< 121.2 ns round trip on 12 m at $0.66c$, 2.42 div at 50 ns/div). ADS uses two 15 m, $\epsilon_r=2.3$ cables (151.7 ns each, 50 and 75 Ω). | Bench echoes appear as separate pulses (sustained step adds to incident level). For $Z_0=50$ Ω, 75 Ω gives $\Gamma=+0.2$; cable loss reduces observed echoes. At a junction, far-end echo scales by $(1-\Gamma_1^2)\Gamma_2$, and matching the far end removes only the far-end echo. Use the 50 and 75 Ω headings in §§7–8 where the text repeats "short". |
| 4 • CST and MATLAB | Build PEC Yagi wires (110 MHz, 12 dBi), drive only the fed element, sweep 10–250 MHz at 10 cells/λ. Optimise 108–118 MHz V dipole (with and without plane reflector) and check 3.5 GHz dish ($d=1.2$ m, $F=0.3d=0.36$ m). | A dip above target frequency suggests lengthening elements. Check $|S_{11}|<-10$ dB at both band edges and far-field directivity separately. Plane reflector boosts forward directivity and reduces back radiation. Extract dish bandwidth, HPBW ($5.0^\circ$) and $\eta_a=G(\lambda/(\pi d))^2$. |
| 5 • Link and coverage | Read signal strength, subtract −110 dBm sensitivity, and compare maps at equal scale across free space, Longley–Rice and close-in at 131 MHz and 3 GHz (isotropic RX). | At 131 MHz, Longley–Rice isotropic is −70.1 dBm (39.9 dB margin), dipole −68.0 dBm, close-in isotropic −81.3 dBm (map −81.2 dBm, 28.7–28.8 dB margin); dish diameter is 22.89 m. At 3 GHz, dish shrinks to 1.00 m, Longley–Rice isotropic drops to 30.26 dB margin and close-in to 1.91 dB—model shifts differ sharply from the 27.2 dB free-space jump. |
