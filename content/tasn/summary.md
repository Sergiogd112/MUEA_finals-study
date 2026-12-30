# Navigation systems [Sistemes de Navegació] · 220309

**Study order.** Try a wind triangle and a bearing fix first. Then practise explaining each instrument and recalling its key figures from memory. The two older finals gave 4–7 of 14 points to two problems and the remaining points to short answers. January coverage and rules after the teaching change are unconfirmed. Practise with a plain scientific calculator and no notes. The frequencies, specifications and categories below describe the course examples, for exam study only.

## First-half tools [repàs]

For a separate resit, use the October lectures on [navigation](https://sergiogd112.github.io/mq2-study-videos/tasn-1-navigation.html), [signals and noise](https://sergiogd112.github.io/mq2-study-videos/tasn-2-signals.html) and [sampling, data and antennas](https://sergiogd112.github.io/mq2-study-videos/tasn-3-data-antennas.html).

**Memorise.** $c\simeq3\times10^8$ m/s, wavelength $\lambda=c/f$ in metres for frequency $f$ in Hz. A power ratio $r$ gives $10\log_{10}r$ dB. Use $20\log_{10}$ for a voltage ratio at equal impedance. $P_{\rm dBm}=10\log_{10}(P/1\,\mathrm{mW})$. Add gains in dB to one absolute level in dBm. Never add two dBm readings as powers. For a low-pass signal limited to $W$ Hz, the ideal Nyquist rate is $2W$ ($f_s\ge 2W$); in practice choose $f_s>2W$ to accommodate the non-ideal anti-aliasing filter (Conversió A/D pp. 6, 11). With $n$ bits per sample there are $2^n$ levels and the raw rate is $nf_s$ bit/s at sample rate $f_s$.

## Wind and bearing fixes [triangle de vent i marcacions]

**Memorise.** Heading [rumb] $H$ points along the nose. Track [derrota] $T$ follows the ground path. Drift [deriva] is their signed difference $T-H$, wrapped to the nearest turn. Bearing [demora] $B$ starts at north. Relative bearing [marcació] $\beta$ starts at the nose. Use one north reference, clockwise degrees, east first, north second. One knot is one nautical mile per hour, 1 NM = 1852 m.

*The following vector formulation and signed-drift convention is a derived solution method using clockwise compass angles and east/north coordinates (consistent with the trigonometric identities in Col·lecció §1 and the 2017/2020 finals).*

$$\mathbf v(s,\theta)=(s\sin\theta,s\cos\theta),\quad \mathbf w=\mathbf v(G,T)-\mathbf v(A,H)$$
$$W=\sqrt{w_E^2+w_N^2},\qquad F=\operatorname{atan2}(-w_E,-w_N)\pmod {360^\circ}$$

$G$ is ground speed, $A$ true airspeed and $W$ wind speed, all in kt. The wind vector points downwind. Report where wind comes **from**, $F$. For zero wind the direction is undefined. If given wind from $F$, add $\mathbf v(W,F+180^\circ)$ to the air vector. For an assigned track resolve wind into rightward $w_\perp=W\sin(F+180^\circ-T)$ and forward $w_\parallel=W\cos(F+180^\circ-T)$ components. Then $H=T-\arcsin(w_\perp/A)$ and $G=A\cos(H-T)+w_\parallel$ on the forward branch. Check $|w_\perp|\le A$ and $G>0$.

**Find the wind.** Ground 130 kt at 070°, air 100 kt at 060°. $\mathbf w=(130\sin70^\circ-100\sin60^\circ,130\cos70^\circ-100\cos60^\circ)=(35.56,-5.54)$ kt. Thus $W=\sqrt{35.56^2+5.54^2}\simeq36.0$ kt and $F=\operatorname{atan2}(-35.56,5.54)\simeq279^\circ$ after wrapping. The difference of speeds alone loses the crosswind.

**Fix with one stationary beacon.** For a straight no-wind leg with north-referenced bearings $B_1,B_2$, $\beta_i=(B_i-H)\bmod 360^\circ$. Draw the **backward** baseline at position 2. For increasing right-side bearings $0<\beta_1<\beta_2<180^\circ$ the interior angles are $a=\beta_1$, $b=180^\circ-\beta_2$, $g=\beta_2-\beta_1$. With elapsed seconds $\Delta t$, baseline $L$ and ranges $r_i$ in NM,

$$L=G\Delta t/3600,\qquad r_1=L\sin b/\sin g,\qquad r_2=L\sin a/\sin g.$$

At 150 kt heading 310°, north-referenced bearings 030° then 060° after 96 s give $\beta_1=80^\circ,\ \beta_2=110^\circ$. Hence $L=150(96)/3600=4$ NM, $r_1=4\sin70^\circ/\sin30^\circ=7.52$ NM and $r_2=4\sin80^\circ/\sin30^\circ=7.88$ NM. For other geometries draw the interior angles afresh. With wind use track for triangle geometry and heading for the instrument. Near-parallel rays give a weak fix.

*Sources — Col·lecció de problemes §1, 58 pp.13–14, January 2017 and 2020 finals p.1.*

## Passband signals [senyals pas-banda]

The real waveform $x$ has spectral copies around $\pm f_0$; for a pure carrier $A\cos(2\pi f_0 t)$ the spectrum is the delta pair $\frac{A}{2}[\delta(f-f_0)+\delta(f+f_0)]$. The Hilbert transform [transformada de Hilbert] delays positive frequencies by 90° and advances negative ones by 90°. Cosine becomes sine, sine becomes negative cosine. With $j^2=-1$, time $t$ in s, angular frequency $\omega_0=2\pi f_0$ in rad/s, and $*$ convolution,

$$\widehat X(f)=-j\operatorname{sgn}(f)X(f),\quad \hat x=x*{1\over\pi t},\quad a=x+j\hat x,\quad A_x(f)=2U(f)X(f).$$

$U$ is the unit step. Visually, forming the analytic signal [senyal analític] $a$ deletes the negative-frequency copy and doubles the positive-frequency copy; the rotating phasor $a(t)=e(t)e^{j\theta_i(t)}$ turns at $\omega_0$ plus any modulation phase rate. Multiplying by $e^{-j\omega_0 t}$ translates that positive spectrum down to baseband ($f=0$), giving the complex envelope [envolupant complex] $b=I+jQ$ in the same units as $x$ (e.g. V).

$$B_x(f)=A_x(f+f_0),\quad b=a e^{-j\omega_0t}=I+jQ=e\,e^{j\phi},\quad e=|b|=\sqrt{I^2+Q^2}.$$
$$x=\Re\{be^{j\omega_0t}\}=I\cos\omega_0t-Q\sin\omega_0t=e\cos(\omega_0t+\phi).$$
$$\phi=\operatorname{atan2}(Q,I),\quad \theta_i=\omega_0t+\phi,\quad f_i={1\over2\pi}{d\theta_i\over dt}=f_0+{\dot\phi\over2\pi}.$$

Unwrap phase in radians before differentiation, away from zeros. The real envelope $e$ is nonnegative. For $x=3\cos\omega_0t+4\sin\omega_0t$ V, $b=3-j4$ V, $e=\sqrt{3^2+4^2}=5$ V and $\phi=\operatorname{atan2}(-4,3)=-53.13^\circ$. The minus sign in reconstruction matters. In a constellation, radial spread means amplitude noise and tangential spread means phase noise. Two radii × eight angles give 16 points or $\log_2 16=4$ bits per symbol.

**Filter trap.** When both the signal and the impulse response $h$ use this same doubled analytic convention, output $y$ satisfies $B_y=B_h B_x/2$ or $b_y=b_h*b_x/2$. Doubling both factors otherwise counts an extra two.

**Memorise these four models.** Normalised zero-mean message $u(t)$, $|u|\le1$, bandwidth $W\ll f_0$ in Hz, carrier amplitude $A$ in V.

- **AM** [modulació d'amplitud]: $x=A(1+mu)\cos\omega_0t$. For index $0\le m\le1$ the envelope follows $A(1+mu)$. For full excursions $m=(e_{\max}-e_{\min})/(e_{\max}+e_{\min})$. Its spectrum shows a discrete carrier delta at $\pm f_0$ flanked by upper and lower sidebands (USB/LSB) spanning $2W$ around each carrier; a tone $f_m$ gives side amplitudes $Am/2$ at $f_0\pm f_m$. For $A=6$ V, $m=0.5$, extremes are $6(1\pm0.5)=9,3$ V.
- **DSB suppressed carrier** [doble banda lateral]: $x=Au\cos\omega_0t$. Spectrum is $\frac{A}{2}[U(f-f_0)+U(f+f_0)]$ — identical $2W$ sidebands to AM but **no carrier deltas**. The envelope $e=A|u|$ loses the sign of $u$. *(Supplementary explanation: coherent detection with a carrier phase reference recovers the signed message.)*
- **PM** [modulació de fase]: $\phi=k_pu$ with $k_p$ in rad, so $f_i=f_0+k_p\dot u/(2\pi)$. Ideal binary phase reversals change sign while preserving constant envelope magnitude, as in GPS.
- **FM** [modulació de freqüència]: $f_i=f_0+\Delta f\,u$, so $\phi=2\pi\Delta f\int u\,dt$, with peak deviation $\Delta f$ in Hz. For sinusoidal $u$ the index is $\Delta f/f_m$. Both angular models have constant envelope and theoretically infinite bandwidth, truncated in practice via Carson's rule (Notes I p. 27). **Trade-off:** angular modulation spends far more bandwidth than AM or baseband in exchange for substantially better $S/N$ and $S/I$ immunity. *(Outside-course standard formula for Carson's rule named in Notes I p. 27: $B\approx 2(\Delta f_{\rm peak}+W)$ Hz; e.g. for $\Delta f=480$ Hz and $W=30$ Hz, $B\approx 2(480+30)=1020$ Hz.)*

*Sources — Tractament de senyals pas_banda pp.3–14, Notes radiogoniomètrics I pp.23–27.*

## Finding the arrival angle [radiogoniometria I]

**Antenna reception relations** (57 p. 3, Notes I pp. 3–5). At matched polarisation, open-circuit voltage $V=\ell_{\rm eff}E$, effective area and voltage relate to antenna resistance $R_{\rm ant}=R_{\rm rad}+R_\Omega$ ($\simeq R_{\rm rad}$ when ohmic losses are negligible), wave impedance $\eta$ in $\Omega$, wavelength $\lambda$ in m, electric field $E$ in V/m and linear directivity $D$:

$$A_{\rm eff}={\ell_{\rm eff}^2\,\eta\over 4 R_{\rm ant}},\qquad V=\ell_{\rm eff}E=\lambda E\sqrt{R_{\rm ant}D\over\pi\eta}=\mathrm{const}\cdot\sqrt{D}\,E.$$

Thus terminal voltage scales with $\sqrt{D}$ for identical antenna resistance and polarisation.

**Memorise six direction-finding observables.** Let $\varphi$ be incidence from broadside, $d$ antenna spacing in m, $k=2\pi/\lambda$ in rad/m.

1. **Rotating narrow beam:** scan at angular speed $\Omega$ rad/s; peak time $t$ from north gives $\varphi=\Omega t$. Reject sidelobes by comparing against an omnidirectional control channel seeing the **same incident field** $E$ (57 p. 6).
2. **Two squinted beams (monopulse amplitude comparison):** for Gaussian power patterns $\exp[-\gamma(\varphi\mp\alpha)^2]$ centred at $\pm\alpha$, envelope logs differ by $\ln(y_2/y_1)=-2\gamma\alpha\varphi$ (beam 1 at $+\alpha$). Common field strength cancels. Angles in rad, $\gamma$ in rad$^{-2}$.
3. **Interferometer** [interferòmetre]: with phase origin at the baseline centre, the two antennas receive phases $\psi_1=+(kd/2)\sin\varphi$ and $\psi_2=-(kd/2)\sin\varphi$. After superheterodyne down-conversion, each channel passes through a **hard limiter** [limitador] built from a **comparator** (clipping to a square wave $\pm A$ with odd harmonics $f_0,3f_0,5f_0,\dots$) followed by a **bandpass filter** passing only the fundamental $f_0$ to yield a constant-envelope sinusoid (Notes I pp. 13–14). Phase detectors and a subtractor compute $w=v_1-v_2=\Delta\psi=kd\sin\varphi\pmod{2\pi}$. For $d=\lambda/2$, $\Delta\psi=\pi/2$ gives $\varphi=\arcsin(1/2)=30^\circ$. Reversing ports flips sign; $d>\lambda/2$ admits ambiguities.
4. **Doppler shift:** $f_D=-v_r/\lambda$ Hz for recession speed $v_r$ in m/s.
   - *Linear motion* (57 p. 12, Notes I p. 16): moving along the baseline at speed $v$ in the course geometry gives path $vt\sin\varphi$, hence $f_D=-v\sin\varphi/\lambda$; an FM discriminator outputs $y\propto\sin\varphi$. Because linear motion must stop and reverse, practical systems use circular motion.
   - *Circular scan* of radius $a$ at $\Omega$ rad/s: phase $\phi(t)=ka\cos(\Omega t-\varphi)$ differentiates to $f_i=f_0-(a\Omega/\lambda)\sin(\Omega t-\varphi)$. FM demodulation and phase comparison with the rotation reference recover $\varphi$ (keep both quadratures to resolve cosine sign ambiguity).
5. **Pulse arrival delay** [retard]: $\Delta t=d\sin\varphi/c$ s (one-way difference; check $|c\Delta t|\le d$).
6. **Multibeam** [multifeix] arrays compare several fixed beams in parallel or steer weights/phases electronically without moving parts.

*Sources — 57 pp.2–19, Notes I pp.2–22.*

## ADF and VOR [radiogoniometria II]

**NDB and ADF.** An NDB [radiofar no direccional] transmits around 300 kHz using vertically polarised ground waves. An elemental vertical dipole or small loop has normalised power pattern $t(\theta,\varphi)=\sin^2\theta$: maximum at $\theta=90^\circ$ and two opposite **nulls** at $\theta=0^\circ,180^\circ$ (58 p. 3). Adding a suitably phased omnidirectional **sense monopole** forms a cardioid with one unique null, removing the 180° ambiguity (58 p. 4).

- **Bellini–Tosi:** two perpendicular fixed external loops feed internal crossed coils; an internal pickup coil at angle $\alpha$ outputs $V\propto\cos(\varphi+\alpha)$, giving nulls at $\varphi=-\alpha\pm90^\circ$ (sense still required). A servo seeks the null automatically.
- **Electronic ADF chain** (58 p. 11): crossed-loop signals $v_1=\cos\varphi\cos\omega_{\rm RF}t$ and $v_2=\sin\varphi\cos\omega_{\rm RF}t$ are mixed with local $\cos\Omega t$ and $\sin\Omega t$ (via a 90° phase shifter) and combined in a **180° hybrid** to give $v=\cos(\Omega t+\varphi)\cos\omega_{\rm RF}t$. An **AM detector** strips the carrier to $v'=\cos(\Omega t+\varphi)$, which mixes with $\cos\Omega t$ to produce $w=\frac{1}{2}[\cos\varphi+\cos(2\Omega t+\varphi)]$; a **low-pass filter** isolates $w'=\frac{1}{2}\cos\varphi$. Digital receivers instead sample the loop channels directly.
- **Fixing with NDBs:** north-referenced bearing $B=(H+\beta)\bmod 360^\circ$. Intersect bearings from two stations, or use a **third NDB** when two bearing lines cross at a shallow angle (poorly conditioned intersection) to resolve/reduce the error area.

**VOR [radiofar omnidireccional de VHF].** Phase difference between two recovered 30 Hz tones encodes the magnetic radial **from the station**, independent of aircraft heading. Using the lag convention of the polar diagram on 58 p. 18 (signals coincide at magnetic north, variable lags by $\Delta t$ clockwise), $R=360^\circ(30\,\mathrm{Hz})\Delta t$. *(Note: 58 p. 22 writes the 30 Hz variable tone with $+\phi$ in $x_A(t)=A_0\sin(2\pi\cdot 30t+\phi)$, which suggests the opposite sign if read as a time-domain phase advance; follow the lag convention of p. 18 for radial calculations.)*

- **Composite VOR baseband signal** (58 pp. 22–23): three baseband components sum before RF AM ($x_{\rm VOR}=A[1+m\,x_{\rm BB}]\cos 2\pi f_0 t$):
  1. $x_A(t)$: 30 Hz azimuth-variable tone;
  2. $x_B(t)$: **1020 Hz** AM subcarrier carrying Morse station identification (and optional voice);
  3. $x_C(t)$: FM subcarrier carrying the 30 Hz reference ($\Delta f=480$ Hz, modulation index $\beta=480/30=16$).
  - *Subcarrier frequency discrepancy:* the derivation on 58 pp. 22–23 and Notes II p. 9 print **9660 Hz**, whereas the manufacturer's specification on 58 p. 26 gives **9960 Hz** for both CVOR and DVOR, consistent with SRF M4 p. 70. Treat 9660 Hz as an apparent transcription error; know 9960 Hz (and mention the printed 9660 Hz if relevant).
- **CVOR vs DVOR construction** (58 pp. 20–26):
  - **Conventional VOR (CVOR):** four fixed antennas around a square, each built from two Alford loops (**4 pairs of Alford loops**), fed with phased currents to rotate the pattern electronically (AM variable, FM reference).
  - **Doppler VOR (DVOR):** central antenna radiates the AM reference; a circular ring of **~48 switched Alford loops** simulates rotation (a rotating mechanical antenna at VHF—~9× lower frequency than TACAN—would be impractically large) to create the FM variable. Apparent rotation is reversed so existing airborne receivers work identically.
- **Operating figures & cockpit use:** **108–118 MHz** (**108–112 MHz shared with ILS**), horizontal polarisation, line-of-sight coverage up to **150 NM** in the lecture example, terrain-limited, with automatic monitors. On the **CDI** (58 p. 27), verify Morse ID, check the **OFF flag** is cleared (valid signal), set the course on the **OBS**, centre the needle, and read the **TO/FROM** flag: FROM shows the radial $R$, TO shows $(R+180^\circ)\bmod 360^\circ$ (e.g. 235° FROM $\leftrightarrow$ 055° TO). Heading equals course only with zero wind; overflying the station flips the flag.

**Read the IFR chart.** A hexagon in a square denotes VOR/DME, a dotted circle denotes NDB. Filled triangles mean compulsory reporting in the exercise, open triangles voluntary. Read arrow directions and sum boxed NM between adjacent fixes (ignore flight levels). Example: SENIA lies on RES $049+180=229^\circ$ FROM and MLA $297-180=117^\circ$ FROM (set ~230° and ~115° on 5° scales, identify both, watch for simultaneous centring). To NEXAS, horizontal route length is $16+15+39=70$ NM, with CMA 270° TO and MLA 250° FROM.

*Sources — 58 pp.2–27, Notes II pp.2–11, Exercici de navegació VOR pp.1–4, LE_ENR_6_1_1_en p.1.*

## DME and TACAN [mesura de distància i navegació tàctica]

**Memorise who asks.** Airborne DME interrogator asks; ground transponder replies. Gaussian-envelope RF pulse pairs limit bandwidth while preserving sharp timing and helping reject multipath. Spacing inside each pair is fixed by mode, while intervals between pairs are **irregular (jittered)** so each aircraft correlates its own unique rhythm at consistent delay and ignores replies to other aircraft (~100 aircraft share ~3000 replies/s; receiver can coast up to 10 s on missing replies).

**DME specifications to memorise** (59 pp. 2–6, Notes DME–TACAN pp. 2–5):

| Parameter | Course value |
|---|---|
| Frequency band & channel spacing | **962–1213 MHz**, **1 MHz** channel separation |
| Pulse shape & timing | Gaussian; width **3.5 ± 0.5 µs** (rise/fall 2.5 ± 0.5 µs); one-way **~6 µs/NM** |
| Intra-pair spacing (interrogation) | X channels: **12 µs**; Y channels: **36 µs** |
| Transponder delay $t_b$ | **50 µs** (p. 3 model: round-trip $\simeq 50\,\mu\mathrm{s}+12\,\mu\mathrm{s/NM}$) |
| Interrogation rate | Spec table (p. 6): **120–150 pairs/s** search, **22–30 pairs/s** tracking. Separate illustration (p. 4, Notes p. 3): **62.5 ms** mean interval (= **16 pairs/s**) |
| Power & receiver sensitivity | Peak pulsed power **1–2.5 kW**; sensitivity **−90 dBm** |
| Station identification | **1350 Hz** pure Morse tone sent for **3 s every 37 s** |
| Accuracy & max coverage | **±0.1 NM + 0.2%** of distance; **195 NM at 40,000 ft** |

For round-trip interval $T$ and station delay $t_b$ in seconds, slant range [distància obliqua] $s$ and horizontal distance $x$ with height difference $h$ in metres:

$$s=c(T-t_b)/2,\qquad x=\sqrt{s^2-h^2}.$$

In the 50 µs model, $T=250$ µs gives $s=3\times10^8(250-50)10^{-6}/2=30\,000$ m. With $h=6000$ m, $x=\sqrt{30^2-6^2}=29.39$ km. Directly overhead $s=|h|$. Subtract $t_b$ once; never subtract intra-pair spacing.

**TACAN** (59 pp. 9–18, Notes DME–TACAN pp. 5–6). Combines DME ranging with azimuth by amplitude-modulating the pulse train (replies + reference bursts + **filler / squitter pairs** [polsos de farciment] so the envelope stays visible even with low traffic). Two coaxial dielectric cylinders with parasitic metal reflectors rotate around the central DME antenna at **15 rev/s (900 rpm)**:

- Inner cylinder (1 reflector): **15 Hz** coarse cardioid AM.
- Outer cylinder (9 reflectors): **135 Hz** fine AM ripple (repeats every **40°**).
- **Main Reference Burst (MRB):** **12 pulse pairs spaced 30 µs apart**, emitted when the 15 Hz peak points magnetic north.
- **Auxiliary Reference Burst (ARB):** **6 pulse pairs spaced 24 µs apart**, emitted every **40°** (when a lobe of the combined pattern faces east).
- **Azimuth recovery & precision:** measure $\Delta t$ from MRB to the 15 Hz envelope peak for coarse sector $\theta=360^\circ(15\,\mathrm{Hz})\Delta t$ (e.g. $\Delta t=1/60$ s $\Rightarrow 90^\circ$), then measure from the closest preceding ARB to the next 135 Hz peak for fine azimuth. Stated azimuth precision: **±0.5°**. **VORTAC** collocates VOR and TACAN.

*Sources — 59 pp.2–18, Notes DME–TACAN pp.2–6.*

## Instrument landing [aterratge instrumental]

Course VFR example (60 p. 2): cloud ceiling **> 1000 ft** and horizontal visibility **> 3 NM**. IFR approaches split into non-precision (lateral only) and precision (lateral + vertical). **Draw the ground layout from memory:** localizer [localitzador] across the centreline extension beyond the far end, glide slope [camí de descens] beside touchdown, upward markers [balises] on the approach, field monitors and optional DME. **40 paired channels** (tuning the localizer selects the paired glide frequency automatically). Horizontal polarisation.

| Subsystem | Band & power (deck 60) | Range / angle & ID | 90 Hz stronger | 150 Hz stronger |
|---|---|---|---|---|
| Localizer | **108–112 MHz** (40 ch), **200 W** | ~**25 NM**, **1020 Hz** AM Morse ID | aircraft **left** | aircraft **right** |
| Glide slope | **328.6–335.4 MHz** (40 ch; rounded 329–335 on p. 11), **50 W** | nominal **2–4°** descent (typ. 3°) | aircraft **high** | aircraft **low** |

Use the inbound pilot's view and state position before correction. **CSB/SBO feed layout** (60 pp. 14–20): central dipole pair radiates carrier + sidebands (CSB, symmetric cosine pattern); outer pairs radiate sidebands only (SBO, antisymmetric sine pattern with opposite signs for 90 Hz and 150 Hz). The receiver compares fractional modulation depths, **not** carrier power: $\mathrm{DDM}=m_{150}-m_{90}$. For $m_{150}=0.24$, $m_{90}=0.16$, $\mathrm{DDM}=+0.08$ means right on the localizer or low on glide.

**Array equations.** With pair positions $d_i$ in m, relative feeds $A_i$, $k=2\pi/\lambda$, lateral angle $\varphi$ and common depth $m$, let $\alpha_i=kd_i\sin\varphi$:

$$m_{150,90}=m\pm{\sum_{i\ge1}A_i\sin\alpha_i\over\cos\alpha_0},\qquad \mathrm{DDM}={2\sum_{i\ge1}A_i\sin\alpha_i\over\cos\alpha_0}.$$

With $d_0=d,d_1=2d$ and small $\varphi$ in radians, $\mathrm{DDM}\approx 8\pi A_1 d\varphi/\lambda$. Glide uses a **vertical stack** of two or three **horizontal** half-wave dipoles above a conducting ground plane that creates **opposite-current images**, doubling effective elements without a tall runway-side mast (60 pp. 25–30). With heights $h_i$ in m and elevation $\gamma$:

$$\mathrm{DDM}'=2A_1{\sin(kh_1\sin\gamma)\over\sin(kh_0\sin\gamma)},\qquad h_1={\lambda\over2\sin\gamma}.$$

The lecturer calls ground level ($\gamma=0$) the first zero of $\mathrm{DDM}'$; both component fields vanish there, so the displayed ratio is $0/0$ (undefined) and cannot guide. Use the first nonzero elevation satisfying $kh_1\sin\gamma=\pi$. At 330 MHz for 3°, $h_1=(300/330)/(2\sin3^\circ)=8.69$ m (p. 30 example: 2.5° $\Rightarrow 10.4$ m). Higher periodic zeros create **false glide paths** at steeper elevations — aircraft intercept the true glide path **from below** to capture the lowest valid zero first (Notes ILS p. 8).

**Marker memory** (60 pp. 33–36). All at **75 MHz**, upward fan beams (distances before threshold; some sites omit markers):
- **Outer:** 4–7 NM, 400 Hz dashes, blue/purple.
- **Middle:** 3000–4000 ft, 1300 Hz alternating dash-dot, amber.
- **Inner:** ~1000 ft, 3000 Hz dots, white.

**ICAO visibility categories & required airborne equipment** (course model, 60 pp. 5–8; DH = decision height [alçada de decisió], RVR = runway visual range [abast visual en pista]; aircraft and crew must be certified for every category):

| Category | Course limits (60 pp. 5–7) | Required airborne equipment / notes |
|---|---|---|
| **CAT I** | DH **> 200 ft**, visibility **> 2600 ft** (**RVR > 1800 ft** with suitable runway lighting) | Single ILS receiver + marker beacon receiver |
| **CAT II** | DH **> 100 ft**, RVR **> 1200 ft** (350 m) | **Dual ILS receiver** + **radio altimeter or inner-marker receiver** (for DH), plus missed-approach attitude guidance (autoland/redundancy begins here in lecture) |
| **CAT IIIA** | DH **< 100 ft**, RVR **> 700 ft** (200 m) | "See to land" |
| **CAT IIIB** | DH **< 50 ft**, RVR **> 150 ft** (50 m) | "See to taxi" |
| **CAT IIIC** | Zero visibility, no DH or RVR limits | Unrestricted in the lecture model |

*Sources — 60 pp.2–36, Notes ILS pp.2–8.*

## Other aids [altres sistemes]

*Keep historical hyperbolic systems brief (recognition level per Notes altres p. 2).* After correcting known transmission offsets, arrival-time difference $\Delta t$ in seconds gives range difference $r_1-r_2=c\Delta t$ in m (e.g. $20\,\mu\mathrm{s}\Rightarrow 6000$ m), defining one hyperbola branch. At least **three synchronised stations** give two independent differences for a 2D fix.

- **Decca** (named in 61 p. 2): early hyperbolic radio aid.
- **Omega** (61 pp. 4–7): **8 stations** giving global coverage (5,000–15,000 NM, up to 500 m differential accuracy), operating **1971–1997**. Transmitted **continuous VLF waves** (10–14 kHz, 4 common frequencies) using time/frequency multiplexing to measure propagation differences. *(Supplementary detail: Omega receivers compared carrier phases across stations.)*
- **Loran-C** (61 pp. 8–13): **90–110 kHz** ground-wave **non-overlapping pulse groups** from a master and secondaries (range **> 1000 NM**, ≥ 3 stations, chain identified by group repetition interval), combining arrival-time differences with **phase measurement** for higher precision (p. 8).
- **MLS** (61 pp. 14–15, Notes altres pp. 2–3): adopted by **ICAO in 1985**; uses **~5 GHz** scanning planar arrays (forward/back azimuth and elevation elements) plus **DME/P** (precision **< 100 ft**, backward-compatible with conventional DME). Supports **curved approaches** and **missed-approach guidance**; limited uptake due to cost and differential GPS competition. **ACARS** carries digital air-ground messages.

*Sources — 61 pp.2–15, Notes altres pp.2–3.*

## Surveillance [vigilància aèria]

**Classification & goals** (R pp. 2–9). Civil surveillance ensures safe separation; military surveillance aims to detect and identify every aircraft.
- *Independent non-cooperative:* **PSR** and airport surface movement radar (**SMR**: X/Ku bands **8–18 GHz**, **1 rev/s**, heavy ground clutter, no inherent ID).
- *Independent cooperative:* **SSR**, **Mode S**, and **multilateration (MLAT)**.
- *Dependent:* aircraft determines its own position and reports it — either **manual** (voice over VHF/HF) or **automatic** (ADS-C, ADS-B).

**PSR timing & radar equation** (R pp. 8–22). One rotating antenna uses a **duplexer** [duplexor] to isolate the sensitive receiver during megawatt transmission (do not confuse with a diplexer). For echo delay $t$, rectangular uncompressed pulse width $\tau$, recovery time $t_r$, repetition period $T$ (PRF $=1/T$), ranges in m and powers in W:

$$R={ct\over2},\quad R_{\min}={c(\tau+t_r)\over2},\quad R_{\max}={c(T-\tau)\over2},\quad \Delta R\simeq{c\tau\over2},\quad P_{\rm avg}=P_{\rm pk}{\tau\over T}.$$

The deck subtracts $\tau$ so the complete echo finishes before the next pulse. Beyond $R_{\max}$, an echo may first overlap the next transmission (truncated or masked); sufficiently late echoes arrive after the next pulse and can be mistaken for returns from a subsequent pulse — **staggering** the PRT reveals such range ambiguities. With $\tau=2$ µs, $t_r=1$ µs, $T=1$ ms: $R_{\min}=150(2+1)=450$ m, $\Delta R=150(2)=300$ m, $R_{\max}=150(1000-2)=149\,700$ m. Narrow horizontal beam separates azimuths (wide antenna), broad vertical fan covers all heights (2D radar does not measure elevation).

$$P_r={P_t D^2 \sigma \lambda^2 \over (4\pi)^3 R^4}.$$

Doubling range drops echo power by $2^4=16$ (−12 dB). Target radar cross section [secció recta radar] $\sigma$ (m²) depends on material, shape and aspect. **Clutter** is unwanted reflected energy (e.g. terrain/buildings), distinct from random thermal receiver noise.

**SSR interrogation & reply waveforms** (R pp. 23–37, Notes Vigilància pp. 6–8). Ground interrogates on **1030 MHz**, aircraft replies on **1090 MHz** (two active $R^{-2}$ links; subtract fixed transponder delay before halving time). Vertical dipole array on top of PSR dish gives vertical polarisation with narrow azimuth and broad elevation.

- **Interrogation (1030 MHz):** **0.8 µs** pulses P1 and P3 (plus omnidirectional control pulse P2 **2 µs** after P1 for ISLS). P1–P3 spacing selects the mode: Mode 1 = 3 µs (mil ID), Mode 2 = 5 µs (mil ID), **Mode 3/A = 8 µs** (civil/mil ID), Mode B = 17 µs (unused), **Mode C = 21 µs** (standard pressure altitude), Mode D = 25 µs (unused). A transponder set to C replies to alternating A and C interrogations with identity and altitude **separately** (Mode C uses 100 ft increments vs 25 ft in Mode S).
- **Reply frame (1090 MHz):** **0.45 µs** pulses with **1 µs** gap (1.45 µs pitch), framed by permanent brackets **F1** and **F2** spaced **20.3 µs** apart. Between F1 and F2 lie 12 data slots plus one unused centre slot **X**:
  `F1  C1 A1 C2 A2 C4 A4  [X]  B1 D1 B2 D2 B4 D4  F2  ...  SPI`
  **SPI** (Special Position Identification) follows **4.35 µs after F2** when the pilot presses IDENT.
- **Octal decoding** (R p. 36): group the 12 bits into four 3-bit octal digits `(A4 A2 A1)(B4 B2 B1)(C4 C2 C1)(D4 D2 D1)` with weights 4, 2, 1 → $8^4=2^{12}=4096$ codes (`0000`–`7777`). *Worked example:* if reply pulses are present at slots `A4, A1, B2, C4, C2, D1`, then $A=4+1=5$, $B=2$, $C=4+2=6$, $D=1 \Rightarrow$ squawk **5261**. Special codes: **7500** hijack, **7600** comms failure, **7700** emergency.

**Sidelobe suppression [supressió de lòbuls secundaris]** (R pp. 38–44, 57 p. 6, 2017 final Q2). **ISLS** acts at the aircraft: omni control $\Omega$ sends P2 2 µs after P1; transponder replies if main $\Sigma$ beats $\Omega$ by at least 9 dB (in the deck) and inhibits for **35 µs** in sidelobes. **RSLS** acts at the ground receiver, comparing directional and omni channels that encounter the **same incident field** $E$ (cancel common propagation/field terms, keeping each antenna's directivity and amplifier gain).

Let $M=D_d+G_d$ be peak directional directivity plus amplifier gain, $L$ positive main-to-side drop, $D_o$ omni directivity, $G_o$ omni amplifier gain and $K$ comparison margin, all in dB.
- **When equality passes** ($\Sigma \ge \Omega + K$, as in 2017 Q2 & official results): $M-L < D_o+G_o+K \le M \Rightarrow M-L-D_o-K < G_o \le M-D_o-K$. For $D_d=28, G_d=54, L=18, D_o=3, K=9$ dB: $M=82$, side $=64 \Rightarrow$ **$52 < G_o \le 70$ dB** (52 excluded, 70 included).
- **For a strict $>$ comparator** ($\Sigma > \Omega + K$, as printed on R pp. 43–44 & Notes I p. 8): the lower endpoint is included and the upper endpoint excluded ($M-L-D_o-K \le G_o < M-D_o-K$; the example becomes **$52 \le G_o < 70$ dB**). **Always follow the inequality printed in the question.**

**SSR artefacts, failure thresholds & signal extractor** (R pp. 45–57):
- **FRUIT:** asynchronous replies to other interrogators on 1090 MHz (filtered by PRF synchronisation).
- **Garbling:** replies to our own interrogation overlap when two aircraft lie within the same main azimuth beam (azimuth separation < beamwidth) and their **ranges from the radar** differ by **< ~3 km** (1.7 NM, matching 20.3 µs), even if widely separated in altitude. **Synchronous garbling** is the worst case, when pulse timings align congruently.
- **Reflections, multipath & split:** off-angle reflections create false targets in range and azimuth; ground multipath causes lost replies, false range or range split; high-PRF **target split** [partició] splits one dense reply burst into two azimuth plots.
- **Why a transponder misses replies (6 causes):** (1) busy replying to another interrogator, (2) **125 µs** post-reply dead time, (3) **35 µs** ISLS sidelobe lockout, (4) airframe shielding during banks (modern aircraft fit two antennas), (5) excessive interrogation (automatic sensitivity reduction), (6) transponder failure.
- **Extracted radar report** (R p. 57): range & azimuth, ID & altitude, confidence code (validated/invalidated), and timestamp.

**Mode S, MLAT & ADS** (R pp. 58–77, Notes Vigilància pp. 9–10). **Mode S** keeps 1030/1090 MHz and A/C compatibility, discovers aircraft via **all-call** and addresses them individually via **roll-call** (eliminating garbling, cutting FRUIT, 25 ft altitude steps), and tracks targets by predicting position from previous positions plus onboard parameters (heading, speed, climb rate). **Multilateration** compares TDOA of 1090 MHz replies at synchronised ground receivers (cooperative yet independent; e.g. Palma de Mallorca taxiways). **ADS-C** uses individual bidirectional point-to-point contracts (costly); satellite data links can provide ADS coverage beyond terrestrial radar, including over oceans. **ADS-B** periodically broadcasts identity, onboard position and velocity without interrogation or acknowledgement to ground stations and nearby aircraft. *Expected course answer for the SSR-based ADS-B carrier:* **Mode S (1090 MHz)** *(the specific broadcast format is called extended squitter in standard outside terminology).*

*Sources — Sistema de vigilancia pp.2–77, Notes Vigilància pp.2–10, 57 p.6.*

## Satellite navigation [navegació per satèl·lit]

**GNSS families, geometry & segments** (65b pp. 2–22, 47–52). Broadcast GNSS (passive users) includes GPS, GLONASS, Galileo, BeiDou (and historic Doppler-based **Transit**); point-to-point niche systems (paid/bidirectional) include Geostar, Starfix, Inmarsat-C and Argos. Three segments: **space** (broadcasts), **control** (passive global monitor stations feed Master Control in **Colorado Springs**, which computes clock/orbit updates for ground upload antennas), and **user** (passive receiver). GPS lecture model: up to **32 satellites** in 6 planes inclined 55°, altitude ~20,180 km, ~12 h orbital period (**23 h 56 min** sidereal ground-track repeat). Satellites carry atomic Rb/Cs clocks; user receivers use inexpensive quartz clocks.

**Position, carrier phase & Doppler.** One-way pseudorange [pseudodistància] in m for satellite $i$ evaluated at **transmission time** $(X_i,Y_i,Z_i)$, receiver $(x,y,z)$ in m, clock bias $b$ in s (positive for a fast receiver) and residual $\epsilon_i$ in m:

$$\rho_i=c(t_{\rm rx}-t_{\rm tx})=\sqrt{(X_i-x)^2+(Y_i-y)^2+(Z_i-z)^2}+cb+\epsilon_i.$$

Four independent pseudoranges solve $(x,y,z,b)$ by Taylor linearisation and iteration. Timing error $\delta r=c\delta t$ gives $300$ m per µs (no factor of 2). Carrier phase $r=\lambda(N+\phi/2\pi)$ reaches ~3 mm precision ($\lambda\simeq 20$ cm) but carries unknown integer cycles $N$. Doppler $f_D=-\dot r/\lambda$ gives line-of-sight range rate; four satellites give 3D velocity and receiver clock drift.

**Signal structure, correlation & link budget** (65b pp. 23–43, Notes Nav Sat pp. 4–9). RHCP, L-band, BPSK (constant ideal envelope), DSSS + CDMA using shift-register **Gold PRN codes**:

| Property | Legacy civil C/A | Military P(Y) |
|---|---|---|
| Carrier(s) | L1 (**1575.42 MHz**) in-phase | L1 (**1575.42 MHz**) quadrature & L2 (**1227.60 MHz**). The modern L5 (**1176.45 MHz**) is a separate civil signal, not P(Y) |
| Chip rate & null-to-null width | **1.023 Mchip/s**, **2.046 MHz** | **10.23 Mchip/s**, **20.46 MHz** |
| Length, period & chip length | **1023 chips**, **1 ms**, **~293 m** | Repeats **weekly**, **~30 m** *(see note below)* |
| Correlation ($n=10$ Gold) | Autocorrelation peak **$2^{10}-1=1023$**; max cross-correlation **$\le 2^{(n+2)/2}+1=65$** | Encrypted (Y-code) for anti-spoofing |

*Note on P-code length:* slides 35 and 42 print conflicting short chip lengths alongside 10.23 Mchip/s and weekly repetition; 10.23 Mchip/s over 7 days actually equals $6.187\times10^{12}$ chips/week.

Composite transmitted signal of satellite $k$ (65b p. 43):
$$s^k(t)=\sqrt{2P_C}(C^k\oplus D^k)\cos(2\pi f_{L1}t)+\sqrt{2P_{PL1}}(P^k\oplus D^k)\sin(2\pi f_{L1}t)+\sqrt{2P_{PL2}}(P^k\oplus D^k)\sin(2\pi f_{L2}t).$$

$$T_{\rm code}=N_c/R_c,\qquad \ell_{\rm chip}=c/R_c,\qquad n_{\rm chip/bit}=R_c/R_b.$$

With $R_c=1.023\times10^6$ chip/s and $R_b=50$ bit/s: $T_{\rm code}=1$ ms, $\ell_{\rm chip}\simeq293$ m (not position accuracy!), and $n_{\rm chip/bit}=20\,460$ chips/bit (20 C/A periods). **Link budget** (65b pp. 23–24): Friis gives $P_r=P_tD_tD_r(\lambda/4\pi R)^2\prod c_i$. In dB: $43.4+13.4-3.4-184.4-2+3=-130$ dBm ($10^{-16}$ W = 100 aW). On p. 24, the **16 dB** arrow compares peak signal spectral density (−190 dBm/Hz) against thermal noise spectral density (−174 dBm/Hz); integrated over a **2 MHz** bandwidth (−111 dBm noise power), −130 dBm received power gives an input **$S/N \approx -19$ dB** ($S/N < 1$ before correlation despreading).

**Navigation message structure** (65b pp. 44–46, Notes Nav Sat pp. 9–10). Ten 30-bit words (0.6 s each) form one **6 s subframe** (300 bits); 5 subframes form a **30 s frame** (1500 bits); 25 frames take **12.5 min** (37,500 bits).
- Every subframe begins with **TLM** (Telemetry word: 8-bit preamble, 16 reserved, 6 parity) and **HOW** (Handover word: 17-bit Time of Week identifying the timing of the **next** subframe, ID/flags, 6 parity).
- **Subframe 1:** time, SV health/accuracy, satellite clock corrections.
- **Subframes 2–3:** precise **ephemerides** [efemèrides] for that satellite.
- **Subframes 4–5:** multiplexed over 25 frames carrying coarse constellation **almanac**, ionospheric model, UTC offset (dUTC) and auxiliary/health data.

**Acquisition, tracking & receiver types** (65b pp. 53–66, 90, Notes Nav Sat pp. 10–13). Correlating $R_{uv}[k]=\sum_n u[n]v^*[n-k]$ searches two unknowns per PRN (32 PRNs):
- **Doppler range & frequency bins:** **±5 kHz** (stationary receiver) or **±10 kHz** (fast-moving user) in **500 Hz** steps $\Rightarrow$ **21 bins** (static) or **41 bins** (fast-moving).
- **Code phase:** **1023** possible chip shifts per 1 ms block. One fast-moving candidate requires $41\times 1023 = 41\,943$ serial trials (static: $21\times 1023 = 21\,483$). Search complexity comparison (p. 59): Serial (41,943 reps, low complexity), Parallel frequency-space (1023 reps, medium), Parallel code-phase FFT (41 reps, high complexity, fastest).
- **Start modes:** older receivers took minutes on a cold start; stored almanac/position speeds a warm start; exact times depend on receiver design — e.g. u-blox NEO-7P datasheet on **65b p. 90**: 56 channels, **cold 30 s, warm 28 s, hot 1 s, aided 5 s**, sensitivity −161 dBm tracking / −147 dBm cold start, horizontal accuracy 2.5 m autonomous / 2.0 m SBAS / <1.0 m PPP.
- **Tracking loops** (65b pp. 59–63): **DLL** (Delay Lock Loop) correlates with **Early, Prompt and Late** PRN replicas spaced ½-chip apart (integrate-and-dump $\to$ code discriminator $\to$ PRN generator); **Carrier PLL / Costas loop** uses I and Q branches (90° shift), LPFs, carrier discriminator, loop filter and NCO to track Doppler and extract 50 bit/s data.
- **Receiver architectures** (65b pp. 65–66): *Continuous multichannel* (tracks 4+ continuously, ~1.3 min TTFF, 10 g), *Slow-sequencing* (0.5–2 s dwell, 30 s data dwell, ~4.0 min, 1 g), *Fast-sequencing / multiplexing* (1/200 s dwell, ~2.5 min, 4 g).

**Errors, DOP & augmentation** (65b pp. 67–88, Notes Nav Sat pp. 13–16):
- **Course error magnitudes:** ephemeris **2–5 m**; satellite clock drift 8.64–17.28 ns/day (2.59–5.18 m, corrected via broadcast coefficients, plus relativistic compensation including a **deliberate frequency offset** in satellite clocks); receiver noise **~0.6 m**; **ionosphere** dispersive **5–15 m** (up to 150 m in high solar activity) — dual-frequency receivers cancel first-order ionospheric bias via:
  $$R_{\rm true}={f_1^2 R_1 - f_2^2 R_2 \over f_1^2 - f_2^2};$$
  **troposphere** non-dispersive refraction (~2.3 m zenith, 9.3 m at 15°, 20–28 m at 5° — when enough other satellites are visible, receivers may exclude very low satellites); **multipath** ("Manhattan effect") **tens of metres**. Historic **Selective Availability** degraded civilian clock/ephemeris; **anti-spoofing** encrypts P into Y; military units add EMP hardening.
- **DOP & UERE:** DOP is dimensionless and depends on the directions of visible satellites from the receiver; the course model predicts poorer vertical geometry (**VDOP > HDOP**) because satellites below the horizon are unavailable. For independent range errors $\sigma_i$ (m), $\mathrm{UERE}=\sqrt{\sum_i\sigma_i^2}$ and $\mathrm{Error}\simeq\mathrm{DOP}\times\mathrm{UERE}$ (e.g. $\sigma=3,4$ m, PDOP 2 $\Rightarrow 2\sqrt{3^2+4^2}=10$ m).
- **Augmentation & DGPS:** surveyed DGPS reference stations broadcast corrections for correlated errors (65b p. 87: RSS drops from 31.1 m with SA / 5.85 m without SA to **0.8 m**; clock, orbit and SA drop to 0, ionosphere 5→0.4 m, troposphere 0.5→0.2 m, while local receiver noise 0.3 m and multipath 0.6 m remain). **SBAS** uses geostationary satellites: **WAAS** (USA), **EGNOS** (Europe), **MSAS / QZSS** (Japan), **GAGAN** (India), **SDCM** (Russia). **GBAS** transmits locally near an airport (<50 cm). **ABAS** = Aircraft Based Augmentation System *(outside background: uses onboard sensors/integrity monitoring)*. **A-GPS** delivers coarse position/almanac over networks to speed acquisition.

*Sources — 65b pp.2–90 (p. 89 bibliography; p. 90 receiver specifications) and Notes Nav Sat pp.2–16.*
