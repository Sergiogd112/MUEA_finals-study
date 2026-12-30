# Aircraft propulsion · 220308

**Study order.** Practise the second-half calculations (T3–4) first. They are the untested blocks. T1–2 serve as a recap. This study scope has no lecturer confirmation. Allow 150 minutes within the three-hour booking. Bring ID, a non-programmable calculator and at most two double-sided sheets to hand in. Avoid red ink.

Sources use PDF pages. D5 = Aircraft Engine Design, D6 = Engine Performance, D7 = Off-Design Analysis, M = Engine Performance and Off Design Analysis manual, OD = On-Design Aircraft Engine Analysis manual. Ex refers to the SPA exercises. Examples below use new data.

## 1 · Cycle and shaft recap [repàs] · review

Draw the engine and label **0** ambient, **2** inlet exit, **13** fan exit, **25** (2.5) low-pressure compressor exit, **3** burner entry, **4** turbine entry, **45** (4.5) between turbines, **5** last turbine exit, **6/16** core/bypass mixer entries, **6A** mixer exit, **7** afterburner exit, **8/9** core throat/exit, **18/19** bypass throat/exit. Omit absent stations. Connect each turbine to its loads. Subscript $t$ means total [de remanso], $D$ design, $c$ cold air or corrected as indicated, $g$ (or $t$) hot gas. Use K, Pa, m/s, kg/s, m², N, W and J/kg. $R,c_p$ in J/(kg K), $R=c_p(\gamma-1)/\gamma$. Ratios, Mach numbers and efficiencies have no units.

**Build the station table.** Write $H_g(M)=1+(\gamma_g-1)M^2/2$, $k_g=(\gamma_g-1)/\gamma_g$ for the local gas. Then

$$T_t=TH,\quad P_t=PH^{1/k},\quad V=M\sqrt{\gamma RT},\quad T=T_t-\frac{V^2}{2c_p}.$$

Inlet is adiabatic: $T_{t2}=T_{t0}$, $P_{t2}=\pi_d P_{t0}$, with $\pi_d=\pi_{d,\max}\eta_r(M_0)$. For the course supersonic recovery model $\eta_r=1$ for $M_0\le1$ and $\eta_r=1-0.075(M_0-1)^{1.35}$ for $1<M_0<5$ (M eq. 6.1). Every $\pi,\tau$ below is outlet/inlet total pressure or temperature. With **isentropic** efficiencies,

$$\tau_c=1+\frac{\pi_c^{k_c}-1}{\eta_c},\quad \pi_c=[1+\eta_c(\tau_c-1)]^{1/k_c},\quad \tau_t=1-\eta_t(1-\pi_t^{k_g}),\quad \pi_t=\left(1-\frac{1-\tau_t}{\eta_t}\right)^{1/k_g}.$$

Use the compressor rule for the fan. Burner [cámara de combustión] pressure $P_{t4}=\pi_b P_{t3}$. Heating value $h_{PR}$ in J/kg. With no bleed, fuel per core air and shaft balance are

$$f=\frac{c_{pg}T_{t4}-c_{pc}T_{t3}}{\eta_b h_{PR}-c_{pg}T_{t4}},\qquad \eta_m(1+f)\dot m_a c_{pg}\Delta T_{t,\mathrm{drop}}=\sum_j\dot m_j c_{pj}\Delta T_{t,j}+\dot W_{\mathrm{takeoff}}.$$

$\dot m_a$ (also $\dot m_{\rm core}$) is core air. Count fan work on **all** inlet air. For bypass ratio [relación de derivación] $\alpha=\dot m_s/\dot m_a$, inlet air is $\dot m_0=(1+\alpha)\dot m_a$, hot flow $(1+f)\dot m_a$. For separate exhausts, sum momentum and pressure thrust [empuje] with ambient $P_0$:

$$F=\dot m_a[(1+f)V_9+\alpha V_{19}-(1+\alpha)V_0]+\sum_{j=9,19}(P_j-P_0)A_j,\qquad \mathrm{TSFC}=\frac{f\dot m_a}{F}.$$

Delete bypass terms for a turbojet. Multiply TSFC [consumo específico] in kg/(N s) by $10^6$ for mg/(N s). $I_{sp}=1/(g_0\,\mathrm{TSFC})$ in seconds using SI and $g_0=9.81$ m/s². For jets $\Delta\dot E_k=\tfrac12(\sum_{\rm out}\dot m V^2-\sum_{\rm in}\dot m V^2)$; for shaft engines add disc power $\dot W_D$ (§12). $\eta_T=\Delta\dot E_k/(\dot m_f h_{PR})$, $\eta_P=FV_0/\Delta\dot E_k$, $\eta_O=\eta_T\eta_P$. At rest $\eta_P=\eta_O=0$ even with large thrust.

**Common mistakes.** Multiplying instead of dividing by $\eta_c$ in $\tau_c$; forgetting $(1+f)$ in the turbine shaft balance or jet momentum; using total inlet air $\dot m_0$ instead of core air $\dot m_a$ in $\dot m_f=f\dot m_a$; mixing kPa and Pa in pressure thrust.

**Recap links** · [Fundamentals](https://sergiogd112.github.io/mq2-study-videos/prop-1-fundamentals.html) · [Configurations](https://sergiogd112.github.io/mq2-study-videos/prop-2-turbofan-propfan.html) · [Turbomachinery](https://sergiogd112.github.io/mq2-study-videos/prop-3-turbomachinery.html). OD §§2–5, 9. D5 pp. 11–16. Ex 4A pp. 1–4.

## 2 · From design point to areas [dimensionado] · T3

**Typical task.** Pick the mission point, read a real cycle optimum, fill missing static states and size sections. Parametric analysis lets areas float ("rubber engine", D5 p. 9). Once sized, check every mission point with those same fixed areas except scheduled nozzle geometry. The peak of specific thrust $S=F/\dot m_0$ (m/s or N/(kg/s)) need not minimise TSFC. D5 p. 18 uses **ambient static** normalisation $x=T_{t0}/T_0$, $y=T_{t4}/T_0$ in its ideal turbojet recap: at given $y$, $\pi_{c,\mathrm{opt}}=(\sqrt y/x)^{1/k_c}$ maximises specific thrust, and its joint optimum construction uses $x-1=(\sqrt y-1)^4/(2\sqrt y-1)$. Use the actual curves for a real engine. For fan design compare contours of $S$, TSFC and efficiency at the same pressure ratio and bypass ratio (D5 p. 20).

- Inlet face often $M_2=0.4$–$0.6$. Repeating-row, repeating-stage compressors keep equal absolute speeds ($V_2=V_{13}=V_3$). Compute $V_2=M_2\sqrt{\gamma_c R_c T_2}$, then $T_3=T_{t3}-V_2^2/(2c_{pc})$, $M_3=V_2/\sqrt{\gamma_c R_c T_3}$. Equal speed does **not** imply equal Mach.
- Course convention $M_4=1$ (choked turbine inlet). At turbine exit use the velocity triangle or supplied map. With blade speed $U$, axial speed $V_x$, loading $\Psi=c_{pg}\Delta T_t/U^2$ per stage and flow coefficient $\Phi=V_x/U$, recover $U=\sqrt{c_{pg}\Delta T_t/(n\Psi)}$ for $n$ equal stages, then $V_5=V_x/\cos\alpha_{\rm exit}$ for angle from axial. Half reaction with constant axial speed and zero exit swirl gives $\Psi=1$ in the repeating-stage model; Ex 4A borrows $\Psi/\Phi=2.5$ from an earlier choice. State any extra triangle input explicitly.
- Installed thrust requirement $T_{\rm req}$ for $n_e$ engines and installation factor $\lambda=T/F$ gives $F=T_{\rm req}/(n_e\lambda)$ and $\dot m_0=F/S$ per engine. Alternatively invert a compressor map or a known area. Check whether specific thrust is per core or per inlet air.

**Memorise** the dimensionless mass flow parameter [parámetro de gasto], with $\sqrt R$ outside it:

$$G_g(M)=\mathrm{MFP}(\gamma_g,M)=\sqrt{\gamma_g}\,M\,H_g(M)^{-(\gamma_g+1)/(2(\gamma_g-1))},\qquad A_i=\frac{\dot m_i\sqrt{R_iT_{ti}}}{P_{ti}G_i(M_i)}.$$

$G$ peaks at the sonic condition $M=1$: $G_c(1)=0.68473$ ($\gamma_c=1.4$) and $G_g(1)=0.66726$ ($\gamma_g=1.3$). Below the peak there are two positive Mach roots (subsonic and supersonic); choose the branch consistent with the geometry.

**Worked example.** Twin-engine aircraft needs $T_{\rm req}=39.6$ kN installed, $\lambda=T/F=0.90$, specific free thrust $S=880$ m/s (turbojet), $f=0.03$, $T_{t4}=1500$ K, $P_{t4}=6$ bar, $R_g=287$ J/(kg K), $\gamma_g=1.30$:

$$F=\frac{T_{\rm req}}{n_e\lambda}=\frac{39600}{2\cdot0.90}=22000\ \mathrm{N},\qquad \dot m_a=\frac{F}{S}=\frac{22000}{880}=25.00\ \mathrm{kg/s}.$$
$$A_4=\frac{(1+f)\dot m_a\sqrt{R_gT_{t4}}}{P_{t4}G_g(1)}=\frac{25.75\sqrt{287\cdot1500}}{600000\cdot0.66726}=0.04220\ \mathrm{m^2}.$$

**Common mistakes.** Setting $M_3=M_2$ instead of $V_3=V_2$ in a repeating-stage compressor; dividing $G$ by $\sqrt R$ (Mattingly's dimensional MFP differs from the course dimensionless MFP); forgetting to divide total turbine drop $\Delta T_t$ by stage count $n$; forgetting $(1+f)$ in $\dot m_4$.

D5 pp. 4–9, 13–23. M pp. 5–6. Ex 4A/B Q1 and 5A pp. 3–4.

## 3 · Corrected quantities and component matching [acoplamiento] · T3

**Step 0 · Read the design station table.** Exercises 5A, 5B and 6A omit compressor, turbine and nozzle efficiencies or recoveries from their text data lists; recover them from Table 1 before starting any off-design calculation:

$$\eta_c=\frac{\pi_c^{k_c}-1}{\tau_c-1},\quad \eta_t=\frac{1-\tau_t}{1-\pi_t^{k_g}},\quad \pi_b=\frac{P_{t4}}{P_{t3}},\quad \pi_n=\frac{P_{t9}}{P_{t5}},\quad R_g=c_{pg}\frac{\gamma_g-1}{\gamma_g},\quad f_D\ \text{from the burner}.$$

Do this for each compressor and turbine separately, then compute $K$ or $K'$, the fixed areas ($A_4, A_8, A_9, A_{18}$) and $M_{9D}$. Check values: Ex 5A gives $\eta_c=0.830$, $\eta_t=0.801$, $\pi_b=0.971$, $\pi_n=0.764$, $\eta_n=0.903$; Ex 6A gives $\eta_{LC}=0.833$, $\eta_{HC}=0.801$, $\eta_{tH}=0.800$, $\eta_{tL}=0.811$, $\pi_n=0.976$.

**Read the reference pair and station first.** M p. 5 uses ISA sea level $T_{\rm ref}=288.15$ K, $P_{\rm ref}=101325$ Pa; Ex 4A/4B/5A/5B/6B use $T_{\rm ref}=300$ K, $P_{\rm ref}=1$ bar; Ex 6A uses $288$ K, $1$ bar. Use the stated reference values throughout. $D$ is a design **operating point** (often at altitude, not SLS). $\theta_i=T_{ti}/T_{\rm ref}$ and $\delta_i=P_{ti}/P_{\rm ref}$ use **total** local conditions, including at station 0:

$$N_{ci}=\frac{N}{\sqrt{\theta_i}},\quad \dot m_{ci}=\frac{\dot m_i\sqrt{\theta_i}}{\delta_i},\quad \frac{\dot m_{ci}}{A_i}=\frac{P_{\rm ref}G_i(M_i)}{\sqrt{R_iT_{\rm ref}}},$$
$$F_c=\frac{F}{\delta_0},\quad \mathrm{TSFC}_c=\frac{\mathrm{TSFC}}{\sqrt{\theta_0}},\quad \dot m_{fc}=\frac{\dot m_f}{\delta_2\sqrt{\theta_2}},\quad \mathrm{TSFC}_c=\pi_d\frac{\dot m_{fc}}{F_c}.$$

**Map drill.** On a compressor map locate the operating line [línea de funcionamiento], intersect the specified corrected-speed curve or constant-$(T_{t4}/T_{t2})$ line, read pressure ratio vertically and corrected flow horizontally. Interpolate linearly between grid ticks. Stay away from the low-flow surge boundary [bombeo] and high-flow choke. Efficiency contours are a separate family. Burner $\pi_b,\eta_b$ vary with flow, pressure and temperature rise (D6 p. 18). On turbine maps check whether the vertical axis is expansion ratio $1/\pi_t=P_{t4}/P_{t5}$; corrected flow saturates once choked. A fan map may give $\alpha/\alpha_D$ against $\pi_f$, while a core map gives **overall** ratio $\Pi=P_{t3}/P_{t2}$; then the downstream compressor alone has $\pi_{\rm downstream}=\Pi/\pi_f$.

**Worked example.** An HPC map at station 25 reads $\dot m_{c25}=32$ kg/s where $\theta_{25}=1.21$ and $\delta_{25}=1.65$:

$$\dot m_a=\dot m_{c25}\frac{\delta_{25}}{\sqrt{\theta_{25}}}=32\cdot\frac{1.65}{\sqrt{1.21}}=48.00\ \mathrm{kg/s}.$$

**Gas generator [generador de gas].** Standard off-design assumptions (M §1.3 p. 4): fixed areas (except variable nozzle parts), choked stations 4 (and 45), constant component efficiencies ($\eta_c,\eta_f,\eta_b,\eta_t,\eta_m$), constant $\pi_{d,\max},\pi_b,\pi_{AB},\pi_n,\pi_{fn}$, calorically perfect cold/hot gases independent of throttle, and constant $1+f$ inside design-ratio equations (recompute $f$ from the burner balance for fuel and thrust). For a single compressor define $r=(T_{t4}/T_{t2})/(T_{t4}/T_{t2})_D$ and $b=(1-\tau_t)/(1-\tau_{tD})$. Continuity between 2 and choked 4 gives straight lines through the origin; shaft work gives the operating line (M eqs. 4.3, 4.7–4.9, 4.17):

$$\frac{\dot m_{c2}}{\dot m_{c2D}}=\frac{\pi_c/\pi_{cD}}{\sqrt r},\qquad \tau_c-1=(\tau_{cD}-1)rb,\qquad \pi_c=[1+(\pi_{cD}^{k_c}-1)rb]^{1/k_c},$$
$$\frac{\dot m_{c2}}{\dot m_{c2D}}=\frac{\pi_c}{\pi_{cD}}\sqrt{\frac{\pi_{cD}^{k_c}-1}{\pi_c^{k_c}-1}\,b},\qquad \frac{N}{N_D}=\sqrt{\frac{T_{t3}-T_{t2}}{(T_{t3}-T_{t2})_D}},\qquad \frac{N_{c2}}{N_{c2D}}=\sqrt{\frac{\pi_c^{k_c}-1}{\pi_{cD}^{k_c}-1}}=\sqrt{rb}.$$

At constant turbine ratios ($b=1$), every gas-generator quantity depends only on the single parameter $T_{t4}/T_{t2}$ (hence fixed $N_{c2}$ fixes $r$ and the map point, while actual rpm scales with $\sqrt{\theta_2}$), and the turbine corrected speed $N_{c4}=N_{c2}\sqrt{T_{t2}/T_{t4}}$ stays constant (M p. 12). Decreasing $\tau_t$ (more turbine work, e.g., by opening the nozzle throat) raises $b$ and shifts the operating line to higher flow, away from surge (M Fig. 4.2 p. 10). For a turbine between choked 4 and exit 5, intersect $\sqrt{\tau_t}/\pi_t=(A_5/A_4)G_g(M_5)/G_g(1)$ with the efficiency curve $\tau_t=1-\eta_t(1-\pi_t^{k_g})$ (M eqs. 4.12–4.14).

**Common mistakes.** Using station 2 corrections on a station 25 map; inserting static $T_0,P_0$ instead of total $T_{ti},P_{ti}$ in $\theta_i,\delta_i$; forgetting that $N_{c2}$ constant implies $T_{t4}/T_{t2}$ constant (not $T_{t4}$ constant); confusing turbine exit Mach $M_5$ with nozzle throat Mach $M_8$.

D6 pp. 4–19. M pp. 4–13. Ex 4A/B Fig. 2, 5A p. 5, 6A pp. 2–5.

## 4 · Control limits and performance [actuaciones] · T3

**Full throttle.** The FADEC protects $T_{t4}$, $\pi_c$, $N$, $T_{t3}$ and $P_{t3}$; the dominant two-limit schedule caps $\pi_c\le\pi_{c,\max}$ and $T_{t4}\le T_{t4,\max}$ (M §5). Flight condition enters the gas generator only through $\theta_0=(T_0/T_{\rm ref})H_c(M_0)$. Both limits coincide uniquely at the **theta break [punto de cambio]** $\theta_{0,\mathrm{break}}$. In general (when design is not at both limits, M eq. 5.6):

$$\theta_{0,\mathrm{break}}=\theta_{0D}\frac{T_{t4,\max}}{T_{t4D}}\frac{\pi_{cD}^{k_c}-1}{\pi_{c,\max}^{k_c}-1}.$$

With **throttle ratio** $TR=T_{t4,\max}/T_{t4,\mathrm{SLS}}$, for $\theta_{0,\mathrm{break}}\ge1$ we have $TR=\theta_{0,\mathrm{break}}$, and at maximum throttle (M eqs. 5.7–5.10):

$$T_{t4}=\min\!\left(T_{t4,\max},\ \theta_0\frac{T_{t4,\max}}{TR}\right),\qquad M_{0,\mathrm{break}}=\sqrt{\frac{2}{\gamma_c-1}\left(\frac{\theta_{0,\mathrm{break}}T_{\rm ref}}{T_0}-1\right)}.$$

A negative radicand means the engine is already temperature-limited at rest ($M_0=0$); for $\theta_{0,\mathrm{break}}<1$, the break occurs at the standard-day altitude where $\theta_0=\theta_{0,\mathrm{break}}$ at $M_0=0$ (M p. 17).
- **Below break ($\theta_0\le\theta_{0,\mathrm{break}}$):** $\pi_c=\pi_{c,\max}$ is active; $T_{t4}/\theta_0$, $N_{c2}$ and $\dot m_{c2}$ plateau; physical speed rises as $N\propto\sqrt{\theta_0}$ (overspeed $\sqrt{TR}$ at the break); $T_{t3}/T_{\rm ref}=\theta_0\tau_{c,\max}$. Specific thrust is lower than turbine materials allow. Static hot-day flat rating holds take-off thrust constant up to $T_0=TR\,T_{\rm ref}$.
- **Above break ($\theta_0>\theta_{0,\mathrm{break}}$):** $T_{t4}=T_{t4,\max}$ is active; $T_{t4}/\theta_0$ falls, so $\pi_c$, $N_{c2}$ and $\dot m_{c2}$ all fall; $T_{t3}/T_{\rm ref}=\theta_0+TR(\tau_{c,\max}-1)$ still rises linearly with $\theta_0$ (more slowly, critical in supersonic cruise, M eq. 5.11). TSFC is higher than the compressor would allow.

**Worked example.** $T_{t4,\max}=1980$ K, $T_{t4,\mathrm{SLS}}=1800$ K on a reference day ($T_0=T_{\rm ref}$, $\gamma_c=1.4$):

$$TR=\frac{T_{t4,\max}}{T_{t4,\mathrm{SLS}}}=\frac{1980}{1800}=1.10,\qquad M_{0,\mathrm{break}}=\sqrt{\frac{2}{1.4-1}(1.10-1)}=\sqrt{0.5}=0.707.$$

At $\theta_0=0.90<\theta_{0,\mathrm{break}}$, the pressure limit acts and $T_{t4}=0.90\cdot(1980/1.10)=1620$ K.

**Reading $T_{t4}$ from a control map at the theta break (Ex 6B).** When a problem specifies the theta break without printing $T_{t4}$, locate the intersection of $\theta_0=1$ with the OPR ceiling on the control map and read $T_{t4}/T_{t4R}$ directly (in Ex 6B, $\theta_0=1$ meets $\mathrm{OPR}=40$ at $T_{t4}/T_{t4R}=1.3$, giving $T_{t4}=1.3\,T_{t4R}=2166.7$ K).

**How to explain any performance comparison (four steps).** State what stays fixed, recompute $\theta_0$ and $\delta_0$, identify the active limit, then undo the corrections via $F=\delta_0 F_c$ and $\mathrm{TSFC}=\sqrt{\theta_0}\,\mathrm{TSFC}_c$.
- **Climb at constant Mach:** total pressure $\delta_0$ drops strongly, driving actual thrust $F$ down; colder air lowers $\sqrt{\theta_0}$ and reduces actual TSFC up to the tropopause (11 km), above which $T_0$ is constant so TSFC flattens while $F$ keeps falling.
- **Accelerate at full throttle:** ram drag causes an initial drop in $F_c$, then a near-plateau up to the break, then a steep fall above it. Higher $TR$ moves the break right and boosts high-speed thrust without changing SLS thrust (M Fig. 5.3).
- **Throttle back at fixed flight condition (throttle hook, M Fig. 5.4):** lower jet velocity raises $\eta_P$ so TSFC first falls, passes a minimum, and then climbs sharply at low power as falling $\pi_c$ collapses $\eta_T$.

**Common mistakes.** Using static $T_0/T_{\rm ref}$ instead of $\theta_0$ with ram heating; assuming both limits apply away from the break; scaling thrust by $\delta_2$ instead of $\delta_0$ (M Table 2.1); declaring TSFC monotonic with throttle or altitude without checking $\theta_0$ and the active limit.

D6 pp. 21–29. M pp. 14–18. Ex 4A/B Q2, 6B Q2.

## 5 · Nozzle decision tree [tobera y bloqueo sónico] · T4

**Write what is imposed before solving.** For a dry jet $P_{t9}=\pi_n P_{t5}$ and $T_{t9}=T_{t8}=T_{t5}$. For a CD nozzle split $\pi_n=\pi_{58}\pi_{89}$ with both kept at design (M eq. 6.3). Define nozzle setting $s=P_0/P_9$, available ratio $NPR=P_{t9}/P_0$, critical ratio $NPR^*=C_g=[(\gamma_g+1)/2]^{1/k_g}$ ($C_g=1.8324$ for $\gamma_g=1.30$, $1.8506$ for $\gamma_g=1.33$, $C_c=1.8929$ for $\gamma_c=1.40$), and isentropic inversion $L_g(z)=\sqrt{2(z^{k_g}-1)/(\gamma_g-1)}$. Then $M_9=L_g(NPR\cdot s)$ when $s$ is prescribed; a matched nozzle [adaptada] has $s=1$. If nozzle efficiency $\eta_n$ replaces $\pi_n$, $\eta_n=(1-T_9/T_{t5})/[1-(P_9/P_{t5})^{k_g}]$; for sonic throat sizing in Ex 5A/5B use $P_8/P_{t5}=[1-(\gamma_g-1)/((\gamma_g+1)\eta_n)]^{1/k_g}$ and $P_{t8}=C_g P_8$.

**Last-turbine coupling (M eqs. 6.6, 6.9).** Let $Q=\sqrt{\tau_t}/\pi_t$ for the last turbine (fixed choked entry 4 or 45). For unchanged recoveries and gas:

$$\frac{Q}{Q_D}=\frac{A_8}{A_{8D}}\frac{G_g(M_8)}{G_g(M_{8D})}=\frac{A_9}{A_{9D}}\frac{G_g(M_9)}{G_g(M_{9D})}.$$

If $M_8=M_{8D}=1$ and $A_8=A_{8D}$, then $Q=Q_D$ and the turbine keeps design $(\tau_{tD},\pi_{tD})$ with no iteration. Otherwise solve $\sqrt{\tau_t}/[1-(1-\tau_t)/\eta_t]^{1/k_g}=Q_{\rm target}$ by bisection or trial on $1-\eta_t<\tau_t\le1$ (larger $\tau_t\iff$ smaller $Q$, less turbine work), and restart from the compressor. Always use the **throat form** ($A_8, M_8$) when a CD nozzle retracts its divergent section so $\pi_{58}$ cancels cleanly without rounding drift from $\pi_n\ne\pi_{nD}$ (as noted in Ex 5B p. 5). Ex 5B scenario 2 prints $\pi_c=9.13$ and $F=59.45$ kN from the exit form; the throat form gives $8.91$ and $57.5$ kN. Both are the same method.

**Five operating cases (M Table 6.1 pp. 22–24):**
1. **Fixed convergent ($8=9$).** If $NPR\ge NPR^*$, choked: $M_9=1$, $P_9=P_{t9}/NPR^*\ge P_0$ (keep pressure thrust). If $NPR<NPR^*$, unchoked: $P_9=P_0$, $M_9=L_g(NPR)$. Compare $M_9$ with $M_{9D}$ before freezing turbine ratios!
2. **Variable convergent, prescribed setting $s=P_0/P_9\le1$.** Subsonic exit fixes $P_9=P_0$ regardless of area, so operate choked ($M_9=1$). Then $P_{t9}=NPR^* P_0/s$, which fixes $\pi_t=P_{t9}/(\pi_n P_{t4})$ (single spool), gives $\tau_t$ from efficiency, and sets $A_9/A_{9D}=Q/Q_D$ (for $M_{9D}=1$). Iterate upstream.
3. **CD nozzle, fixed sonic throat, variable exit ($s=P_0/P_9$ given).** Set $P_9=P_0/s$, compute $M_9=L_g(NPR\cdot s)$. Valid if $M_9>1$; then $A_9/A_{9D}=G_g(M_{9D})/G_g(M_9)$. If $M_9\le1$ (or if commanded $A_9<A_8$), the controller retracts to the convergent stop $A_9=A_8$, switches recovery to $\pi_{58}=P_{t8}/P_{t5}$, and re-solves as Case 1!
4. **CD nozzle, fixed exit area ($A_9/A_{9D}$ given), choked throat.** Target $G_g(M_9)=G_g(M_{9D})A_{9D}/A_9$ (for unchanged geometry $M_9=M_{9D}$). Find both subsonic ($M_{9,\mathrm{sub}}<1$) and supersonic ($M_9>1$) roots. Throat stays choked while $NPR\ge NPR_{\rm sub}=H_g(M_{9,\mathrm{sub}})^{1/k_g}$ (M eq. 6.18). On the shock-free supersonic branch $P_9=P_{t9}/H_g(M_9)^{1/k_g}$ (retain signed pressure thrust $(P_9-P_0)A_9$). Strong overexpansion with internal shocks lies outside the course model.
5. **Subsonic CD nozzle (venturi), $NPR<NPR_{\rm sub}$.** $P_9=P_0$, subsonic $M_9=L_g(NPR)$, throat Mach from $G_g(M_8)=G_g(M_{8D})(A_9/A_{9D})G_g(M_9)/G_g(M_{9D})$ (subsonic root), then rematch turbine $Q$ via eq. 6.6.

**Worked example.** Matched CD nozzle ($s=1$), $\gamma_g=1.30$, $M_{9D}=1.80$ ($G_g(1.80)=0.44961$). At $NPR=3.0$:

$$M_9=L_g(3.0)=\sqrt{\frac{2}{0.3}(3.0^{3/13}-1)}=1.387>1,\qquad \frac{A_9}{A_{9D}}=\frac{G_g(1.80)}{G_g(1.387)}=\frac{0.44961}{0.59838}=0.7514.$$

At $NPR=1.5$: $M_9=L_g(1.5)=0.809\le1$, so the variable-exit supersonic branch fails; close to $A_9=A_8$, switch to $\pi_{58}$ and retest as convergent.

**Common mistakes.** Using cold-air $C_c=1.893$ on a hot nozzle ($C_g=1.832$); testing a fixed CD nozzle against $NPR^*$ instead of $NPR_{\rm sub}$; dropping negative pressure thrust on an overexpanded fixed exit; assuming a choked exit now means $Q=Q_D$ without checking if the design nozzle was unchoked.

D7 pp. 5–9. M pp. 20–25. Ex 5A pp. 3–5 and 5B pp. 4–6.

## 6 · Single-spool turbojet [turborreactor de un eje] · T4

```
0 → inlet 2 → C 3 → burner 4 → T 5 → throat 8 → exit 9
Shaft:  T → C
```

**What stays constant and why (M Table 7.1, p. 25).** Fixed areas $A_4, A_8$, efficiencies $\eta_c,\eta_b,\eta_t,\eta_m$, recoveries $\pi_{d,\max},\pi_b,\pi_n$, gas properties, $h_{PR}$, and $1+f$ in design ratios. Independent inputs are $M_0, T_0, P_0$, throttle $T_{t4}$ (or $N_{c2}$) and nozzle setting $P_0/P_9$ (or $A_9/A_{9D}$). Because station 4 is choked, turbine ratios $(\tau_t,\pi_t)$ stay at design **as long as** throat 8 stays choked with $A_8=A_{8D}$ (since $Q=\sqrt{\tau_t}/\pi_t\propto A_8 G_g(M_8)/[A_4 G_g(1)]$ is fixed).

**Off-design algorithm (M p. 26, Fig. 7.1).**
1. Solve freestream and inlet: $T_{t2}=T_{t0}$, $P_{t2}=\pi_d P_{t0}$. Compute $r=(T_{t4}/T_{t2})/(T_{t4}/T_{t2})_D$ (if $N_{c2}$ is fixed and $b=1$, $r=(N_{c2}/N_{c2D})^2$ gives $T_{t4}$; check limits!).
2. Initialise turbine at design: $\tau_t=\tau_{tD}$, $\pi_t=\pi_{tD}$ ($b=1$).
3. Compressor: $\tau_c=1+(\tau_{cD}-1)rb$, $\pi_c=[1+\eta_c(\tau_c-1)]^{1/k_c}$ (or read map at $r$), $T_{t3}=\tau_c T_{t2}$.
4. Burner: compute $f$ from §1 energy balance; $P_{t4}=\pi_b\pi_c P_{t2}$.
5. Nozzle & **choking check** (§5): compute $T_{t5}=\tau_t T_{t4}$, $P_{t9}=P_{t4}\pi_t\pi_n$, $NPR=P_{t9}/P_0$, determine regime, $M_8, M_9, P_9$ (and $A_9/A_{9D}$ if variable).
6. If $M_8=M_{8D}$ and $A_8=A_{8D}$, turbine stays at design and the loop ends. Otherwise update $\tau_t,\pi_t$ from $Q/Q_D=(A_8/A_{8D})G_g(M_8)/G_g(M_{8D})$ and return to **step 3** until $|\Delta\tau_t|<10^{-4}$ (average successive guesses if oscillatory).
7. Performance: core mass flow $\dot m_a=\dot m_{aD}(P_{t3}/P_{t3D})\sqrt{T_{t4D}/T_{t4}}$ (M eq. 6.20), speed $N/N_D=\sqrt{(T_{t3}-T_{t2})/(T_{t3}-T_{t2})_D}$, $V_9$, $F$, TSFC and efficiencies (§1).

**Worked example (descent, matched variable CD exit).** Design: $T_{t2D}=250$ K, $P_{t2D}=40$ kPa, $T_{t4D}=1600$ K, $\pi_{cD}=10$, $\dot m_{aD}=24$ kg/s, $P_{0D}=26$ kPa, $V_{0D}=250$ m/s, matched CD $M_{9D}=1.9587$ ($F_D=21.89$ kN, $\mathrm{TSFC}_D=39.55$ mg/(N s)), $\tau_{tD}=0.86528$, $\pi_{tD}=0.495266$, $\eta_c=0.85$, $\eta_t=0.90$, $\eta_m=0.99$, $\pi_b=0.96$, $\eta_b=0.99$, $\pi_n=0.98$ ($\pi_{58}=0.99$), $h_{PR}=43$ MJ/kg, cold/hot $\gamma=1.4/1.3$, $R=287$, $c_p=1004.5/1243.67$ J/(kg K). New condition: $T_{t2}=270$ K, $P_{t2}=50$ kPa, $P_0=38$ kPa, $V_0=210$ m/s, $T_{t4}=1512$ K, fixed throat, matched exit ($s=1$).
- Throttle ratio: $r=(T_{t4}/T_{t2})/(T_{t4}/T_{t2})_D=(1512/270)/(1600/250)=0.8750$. Try $b=1$:
  $$\pi_c=[1+(\pi_{cD}^{k_c}-1)r]^{1/k_c}=[1+(10^{2/7}-1)0.8750]^{3.5}=8.045,$$
  $$T_{t3}=T_{t2}\left[1+\frac{\pi_c^{k_c}-1}{\eta_c}\right]=270\left[1+\frac{8.045^{2/7}-1}{0.85}\right]=528.68\ \mathrm{K},\quad f=\frac{1243.67(1512)-1004.5(528.68)}{0.99(43\cdot10^6)-1243.67(1512)}=0.03316.$$
- Turbine & nozzle: $T_{t9}=\tau_t T_{t4}=0.86528(1512)=1308.3$ K, $P_{t9}=P_{t2}\pi_c\pi_b\pi_t\pi_n=50(8.045)(0.96)(0.495266)(0.98)=187.43$ kPa.
- Choking check: $M_9=L_g(P_{t9}/P_0)=L_g(187.43/38)=1.723>1$ confirms the choked throat ($b=1$ holds!).
  $$\frac{A_9}{A_{9D}}=\frac{G_g(M_{9D})}{G_g(M_9)}=\frac{G_g(1.9587)}{G_g(1.723)}=\frac{0.39102}{0.47879}=0.8167,$$
  $$T_9=\frac{T_{t9}}{H_g(M_9)}=\frac{1308.3}{1+0.15(1.723)^2}=905.3\ \mathrm{K},\quad V_9=M_9\sqrt{\gamma_g R_g T_9}=1.723\sqrt{1.3(287)(905.3)}=1001.3\ \mathrm{m/s}.$$
- Mass flow & performance:
  $$\dot m_a=\dot m_{aD}\frac{P_{t2}\pi_c}{P_{t2D}\pi_{cD}}\sqrt{\frac{T_{t4D}}{T_{t4}}}=24\frac{50(8.045)}{40(10)}\sqrt{\frac{1600}{1512}}=24.83\ \mathrm{kg/s},$$
  $$F=\dot m_a[(1+f)V_9-V_0]=24.83[1.03316(1001.25)-210]=20.47\ \mathrm{kN},\quad \mathrm{TSFC}=\frac{10^6 f\dot m_a}{F}=40.22\ \mathrm{mg/(N\cdot s)}.$$
  Higher inlet pressure raised $\dot m_a$ even though $\pi_c$ fell.
- **Unchoking recovery check (same engine at low SLS power, style of Ex 5B Scen. 1):** $T_{t2}=300$ K, $P_{t2}=98$ kPa, $P_0=100$ kPa, $V_0=0$, $T_{t4}=960$ K ($r=0.50$). Pass 1 ($b=1$) gives $\pi_c=3.809$, $NPR=1.739$, $M_9=0.953<1$ (**fails!**). Retract to convergent ($A_9=A_8$, recovery $\pi_{58}=0.99$): $NPR=1.757<1.832$, $M_8=M_9=0.962$. Rematch $Q/Q_D=G_g(0.962)/G_g(1)=0.9988\implies\tau_t=0.86554,\pi_t=0.49598$. Recomputing compressor gives $\pi_c=3.801$, $NPR=1.756$, $M_9=0.962$, $|\Delta\tau_t|<10^{-4}$: converged! $\dot m_a=28.85$ kg/s, $V_9=501.8$ m/s, $F=14.73$ kN, $\mathrm{TSFC}=34.45$ mg/(N s).

**Common mistakes.** Never checking $M_9>1$ or $NPR\ge NPR^*$ after assuming design turbine ratios; rematching the nozzle without returning to the compressor; dropping pressure thrust when $A_9$ is fixed; misreading "reduced to 80%" as a 20% factor instead of 0.80 (Ex 5A/5B). Also note Ex 4B p. 5 has a decimal slip in its optimum-flow line: verify with $\delta_2/\sqrt{\theta_2}$.

D7 pp. 4–10. M pp. 25–27. Ex 5A/B.

## 7 · Twin-spool turbojet [turborreactor de doble eje] · T4

```
0 → inlet 2 → LPC 25 → HPC 3 → burner 4 → HPT 45 → LPT 5 → throat 8 → exit 9
HP:  HPT → HPC     /     LP:  LPT → LPC
```

**What stays constant and why (M Table 8.1, p. 28).** All §6 constants apply to both spools. Crucially, stations 4 and 45 are both choked with fixed areas $A_4, A_{45}$, so continuity gives $\sqrt{\tau_{tH}}/\pi_{tH}=A_{45}/A_4=\text{const}$ (M eq. 8.1): **the HPT is permanently locked at its design ratios** $(\tau_{tHD},\pi_{tHD})$! Only the **LPT** sits between choked 45 and nozzle throat 8, so $(\tau_{tL},\pi_{tL})$ stay at design only while $M_8=M_{8D}$ and $A_8=A_{8D}$; otherwise LPT updates via M eq. (8.2) and feeds back to LPC, then through $T_{t25}$ to HPC.

**Off-design algorithm (M p. 29, Fig. 8.1).**
1. Solve freestream and inlet ($T_{t2}, P_{t2}$). Compute $r=(T_{t4}/T_{t2})/(T_{t4}/T_{t2})_D$.
2. Fix HPT at design ($\tau_{tH}=\tau_{tHD},\pi_{tH}=\pi_{tHD}$); initialise LPT at design ($\tau_{tL}=\tau_{tLD},\pi_{tL}=\pi_{tLD}$, so $b_L=(1-\tau_{tL})/(1-\tau_{tLD})=1$).
3. Low-pressure compressor (M eq. 8.6): $\tau_{LC}=1+(\tau_{LC,D}-1)r b_L$, $\pi_{LC}=[1+\eta_{LC}(\tau_{LC}-1)]^{1/k_c}$, $T_{t25}=\tau_{LC} T_{t2}$.
4. High-pressure compressor (M eq. 8.4): $r_H=(T_{t4}/T_{t25})/(T_{t4}/T_{t25})_D=r(\tau_{LC,D}/\tau_{LC})=r(T_{t2}/T_{t2D})(T_{t25D}/T_{t25})$, $\tau_{HC}=1+(\tau_{HC,D}-1)r_H$, $\pi_{HC}=[1+\eta_{HC}(\tau_{HC}-1)]^{1/k_c}$, $T_{t3}=\tau_{HC} T_{t25}$, $\Pi=\pi_{LC}\pi_{HC}$.
5. Burner ($f$), HPT, LPT, and nozzle **choking check** (§5) using $P_{t9}=P_{t2}\Pi\pi_b\pi_{tH}\pi_{tL}\pi_n$.
6. If $M_8\ne M_{8D}$ or $A_8\ne A_{8D}$, update $(\tau_{tL},\pi_{tL})$ via $Q_L/Q_{LD}=(A_8/A_{8D})G_g(M_8)/G_g(M_{8D})$ (M eq. 8.2) and return to **step 3** until $|\Delta\tau_{tL}|<10^{-4}$.
7. Compute $\dot m_a=\dot m_{aD}(P_{t3}/P_{t3D})\sqrt{T_{t4D}/T_{t4}}$, $F$, TSFC, efficiencies, and **both** spool speeds separately (M eq. 8.7): $N_L/N_{LD}=\sqrt{(T_{t25}-T_{t2})/(T_{t25}-T_{t2})_D}$, $N_H/N_{HD}=\sqrt{(T_{t3}-T_{t25})/(T_{t3}-T_{t25})_D}$.

**Shared calculator data for §§7–13.** Each engine below shares the same inlet and flight condition; retain full precision between steps. $T_{t2D}=T_{t2}=250$ K, $P_{t2D}=P_{t2}=50$ kPa, $T_{t4D}=1600$ K, $\dot m_{aD}=18$ kg/s; new $P_0=35$ kPa, $V_0=235$ m/s ($T_0=222.51$ K, $a_0=299.01$ m/s, $M_0=0.7859$, $\rho_0=0.5481$ kg/m³). Cold/hot $\gamma=1.4/1.3$, $R=287$, $c_p=1004.5/1243.667$ J/(kg K). $\eta_{LC}=\eta_{HC}=0.85$, $\eta_f=\eta_t=0.90$, $\eta_m=0.99$, $\pi_b=0.96$, $\eta_b=0.99$, $\pi_n=\pi_{fn}=0.98$, $h_{PR}=43$ MJ/kg. Matched CD exits with fixed sonic throats unless stated. Helper shorthand: $C(t,e)=[1+e(t-1)]^{3.5}$, $B(x,y)=(1243.667y-1004.5x)/(0.99\cdot43\cdot10^6-1243.667y)$, $J_g(T_t,P_t)=L_g(P_t/35)\sqrt{\gamma_g R_g T_t/H_g(L_g(P_t/35))}$ (kPa).

**Worked example (dry throttle-back).** Design: $\tau_{LC,D}=1.40$ ($T_{t25D}=350$ K), $\tau_{HC,D}=1.80$ ($T_{t3D}=630$ K), $\Pi_D=17.1179$, HPT $(0.861846,0.485706)$, LPT $(0.942750,0.752160)$. New $T_{t4}=1440$ K ($r=1440/1600=0.90$).
- Initialise $b_L=1$. LPC: $\tau_{LC}=1+(\tau_{LC,D}-1)rb_L=1+0.40(0.90)=1.3600$, $T_{t25}=250(1.36)=340.0$ K, $\pi_{LC}=C(1.36,0.85)=2.5457$.
- HPC: $r_H=rT_{t25D}/T_{t25}=0.90(350/340)=0.92647$, $\tau_{HC}=1+(\tau_{HC,D}-1)r_H=1+0.80(0.92647)=1.74118$, $\pi_{HC}=C(1.74118,0.85)=5.5291$, $\Pi=\pi_{LC}\pi_{HC}=14.0753$, $T_{t3}=340(1.74118)=592.0$ K. Notice HPC drops less than LPC because its inlet $T_{t25}$ cooled!
- Burner & turbines: $f=B(592,1440)=0.029334$, $T_{t5}=T_{t4}\tau_{tH}\tau_{tL}=1440(0.861846)(0.94275)=1170.01$ K, $P_{t9}=50(14.0753)(0.96)(0.485706)(0.75216)(0.98)=241.89$ kPa.
- Choking check: $M_9=L_g(241.89/35)=1.936>1$ confirms the choked throat ($b_L=1$ holds). $V_9=J_g(1170.01,241.89)=1023.39$ m/s.
- Performance & speeds: $\dot m_a=18(14.0753/17.1179)/\sqrt{0.90}=15.601$ kg/s, $F=15.601[1.029334(1023.39)-235]=12.77$ kN, $\mathrm{TSFC}=10^6(0.029334)(15.601)/12768=35.84$ mg/(N s). $N_L/N_{LD}=\sqrt{(340-250)/(350-250)}=0.949$, $N_H/N_{HD}=\sqrt{(592-340)/(630-350)}=0.949$.

**Common mistakes.** Driving HPC with $r$ instead of $r_H=(T_{t4}/T_{t25})/(T_{t4}/T_{t25})_D=r\tau_{LC,D}/\tau_{LC}$; changing HPT ratios when the nozzle unchokes (HPT is locked by choked 4 and 45); converting $\tau_{LC}\tau_{HC}$ together to $\Pi$ instead of converting each compressor's $\tau$ to $\pi$ separately; forgetting to recompute $r_H$ after an LPT update.

D7 pp. 12–18. M pp. 28–30. Ex 6A pp. 3–5.

## 8 · Twin-spool turbojet with reheat [poscombustión] · likely

```
0 → inlet 2 → LPC 25 → HPC 3 → burner 4 → HPT 45 → LPT 5 → reheat 7 → throat 8 → exit 9
HP:  HPT → HPC     /     LP:  LPT → LPC     /     control schedules A8
```

**What stays constant and why (M §8.1 pp. 29–32, Table 8.2).** Lighting the afterburner adds $T_{t7}$ as an independent input and $f_{AB}$ as a dependent variable (with constants $\pi_{AB},\eta_{AB}$). By scheduling the sonic throat $A_8/A_{8,\mathrm{dry}}$ so that $\dot m_5, P_{t5}, T_{t5}$ remain unchanged, **the entire dry core upstream of station 5 stays frozen** (same LPC, HPC, HPT, LPT, $\dot m_a$, $f$, $N_L$, $N_H$).

**Off-design algorithm (M pp. 31–32, Fig. 8.2).**
1. Solve the dry engine completely (§7) to get $f, T_{t5}, P_{t5}, \dot m_a$ and dry spool speeds.
2. Afterburner energy balance with dry mass per core air $w=1+f$ and inlet $i=5$:
   $$f_{AB}=w\frac{c_{p7}T_{t7}-c_{pi}T_{ti}}{\eta_{AB}h_{PR}-c_{p7}T_{t7}}.$$
3. Schedule the choked throat area to isolate the turbines (M eq. 8.8):
   $$\frac{A_8}{A_{8,\mathrm{dry}}}=\frac{w+f_{AB}}{w}\frac{\pi_{AB,\mathrm{dry}}}{\pi_{AB}}\sqrt{\frac{R_7T_{t7}}{R_iT_{ti}}}\frac{G_i(1)}{G_7(1)}.$$
4. Nozzle & **choking check** (§5) using station 7 gas ($\gamma_7, R_7, T_{t7}$) and $P_{t9,\mathrm{wet}}=P_{t9,\mathrm{dry}}(\pi_{AB}/\pi_{AB,\mathrm{dry}})$. Verify $M_8=1$ (e.g., $M_9>1$ for matched CD, or $NPR_{\rm wet}\ge C_7$ for convergent). **If choking fails**, do not freeze the dry spools: iterate LPT via M eq. (8.2) back to the LPC! With $A_8$ kept on the eq. (8.8) schedule use $Q_L/Q_{LD}=G_7(M_8)/G_7(1)$ — do **not** insert the reheat area ratio $A_8/A_{8,\mathrm{dry}}$ (by continuity from 45 to 8, the $T_{t7}, f_{AB}$ and $\pi_{AB}$ factors cancel exactly).
5. Compute wet $V_9$, thrust with $(w+f_{AB})V_9$, and total $\mathrm{TSFC}=(f+f_{AB})\dot m_a/F$.

**Worked example.** Continue the dry §7 engine ($f=0.029334$, $T_{t5}=1170.01$ K, $P_{t9,\mathrm{dry}}=241.885$ kPa, $\dot m_a=15.601$ kg/s) with $T_{t7}=1900$ K, $\eta_{AB}=0.96$, $\pi_{AB}=0.95$, $\pi_{AB,\mathrm{dry}}=1$, unchanged hot gas ($\gamma_7=\gamma_g=1.30$, $c_{p7}=1243.667$ J/(kg K)):
- Reheat fuel: $w=1+f=1.029334$,
  $$f_{AB}=1.029334\cdot\frac{1243.667(1900-1170.01)}{0.96(43\cdot10^6)-1243.667(1900)}=0.024013.$$
- Scheduled throat:
  $$\frac{A_8}{A_{8,\mathrm{dry}}}=\frac{1.053347}{1.029334}\cdot\frac{1}{0.95}\sqrt{\frac{1900}{1170.01}}=1.3727\ (+37.3\%).$$
- Choking check & exit velocity: $P_{t9,\mathrm{wet}}=0.95(241.885)=229.79$ kPa, $M_9=L_g(229.79/35)=1.904>1$ (choked throat confirmed!). $V_9=J_g(1900,229.79)=1290.26$ m/s.
- Performance: $F=15.601[1.053347(1290.26)-235]=17.54$ kN ($+37.3\%$), $\mathrm{TSFC}=10^6(0.029334+0.024013)(15.601)/17537=47.46$ mg/(N s) ($+32.4\%$).

**Common mistakes.** Forgetting the dry fuel $f$ inside $w=1+f$ or total TSFC $(f+f_{AB})$; omitting $\pi_{AB,\mathrm{dry}}/\pi_{AB}$ in $A_8$ (when dry afterburner pressure loss differs from 1); freezing the dry spools when the wet nozzle fails to choke; using $c_{p5}$ when station 7 gas properties differ.

M §8.1 pp. 29–32.

## 9 · Single-spool turbofan [turbofán de un eje] · T4

```
0 → inlet 2 → fan 13 → C 3 → burner 4 → T 5 → core throat 8 → exit 9
              fan 13 → bypass throat 18 → exit 19
Shaft:  T → fan (all air) + C (core air)
```

**What stays constant and why (M §9.3 p. 36, Ex 6B).** Fixed areas $A_4, A_8, A_{18}$, efficiencies $\eta_f,\eta_c,\eta_b,\eta_t,\eta_m$, recoveries $\pi_{d,\max},\pi_b,\pi_n,\pi_{fn}$, gas properties, and $1+f$ in ratios. The turbine stays at design $(\tau_{tD},\pi_{tD})$ while core throat 8 stays choked with fixed $A_8$. Because one turbine drives two loads (fan + core compressor), **one extra closure equation** is needed. Write $\tau_O=T_{t3}/T_{t2}$ (overall temperature ratio), $\Pi=P_{t3}/P_{t2}$ (overall pressure ratio, OPR), $u=\tau_f-1$. Choose the model stated in the problem:
- **Specific-work proportionality (M eqs. 9.11–9.12):** fan and compressor share one shaft ($N^2$), so $K=[(\tau_O-\tau_f)/(\tau_f-1)]_D$ stays constant:
  $$\tau_f-1=(\tau_{fD}-1)rb\frac{1+\alpha_D+K}{1+\alpha+K},\qquad \tau_O=\tau_f+K(\tau_f-1).$$
- **Constant power split (M eqs. 9.13–9.14, Ex 6B):** bypass fan work stays a fixed fraction $K'$ of total core compression work (2 to 3, fan inner + core compressor):
  $$K'=\left[\frac{\alpha(\tau_f-1)}{\tau_O-1}\right]_D,\qquad \tau_O-1=(\tau_{OD}-1)rb,\qquad \tau_f=1+K'\frac{\tau_O-1}{\alpha}.$$
  *Advantages:* the core behaves as an independent gas generator (you read $\Pi$ once from the core map, then $\pi_{\rm core\,comp}=\Pi/\pi_f$), and iteration couples only $\tau_f$ with $\alpha$. *Limitations (M p. 36):* away from $\alpha=\alpha_D$ it implies different shaft speeds $N_{\rm fan}/N_{\rm core}=\sqrt{\alpha_D/\alpha}$ and ignores how higher $\alpha$ slows the core; qualitative far from $\alpha_D$.

- **Rule connecting $\tau_O$ and $\Pi$ (never mix sources!):**
  - *Map or OPR cap gives $\Pi$, constant power split (as in Ex 6B):* compute $\tau_O$ **from** $\Pi$, $\tau_O=1+(\tau_{OD}-1)(\Pi^{k_c}-1)/(\Pi_D^{k_c}-1)$ (the shaft balance then holds only approximately; the course accepts that). With the $K$ model this formula does not apply: find the $\tau_f$ for which the last formula of this list gives that $\Pi$, then $\tau_O=\tau_f+K(\tau_f-1)$.
  - *No map or cap (constant power split):* take $\tau_O$ from the shaft balance ($\tau_O-1=(\tau_{OD}-1)rb$) and compute $\Pi=[1+(\Pi_D^{k_c}-1)rb]^{1/k_c}$ using constant design efficiency.
  - *Specific-work proportionality ($K$):* $\tau_O=\tau_f+K(\tau_f-1)$ and $\Pi=\pi_f\,[1+\eta_c(\tau_O/\tau_f-1)]^{1/k_c}$.

**Off-design algorithm (M p. 36, Ex 6B pp. 3–5).**
1. Solve freestream and inlet ($T_{t2}, P_{t2}$); compute $r=(T_{t4}/T_{t2})/(T_{t4}/T_{t2})_D$.
2. Initialise $\tau_f=\tau_{fD}$, $\alpha=\alpha_D$, $\tau_t=\tau_{tD}$, $\pi_t=\pi_{tD}$ ($b=1$).
3. Compute fan $\pi_f=[1+\eta_f(\tau_f-1)]^{1/k_c}$, $T_{t13}=\tau_f T_{t2}$, and overall core $\tau_O,\Pi$ using the rule above (constant split: map $\Pi\to\tau_O$ or shaft $\tau_O\to\Pi$; constant $K$: $\Pi=\pi_f[1+\eta_c(\tau_O/\tau_f-1)]^{1/k_c}$), then $T_{t3}=\tau_O T_{t2}$.
4. Solve bypass nozzle ($P_{t19}=P_{t2}\pi_f\pi_{fn}$, cold gas $\gamma_c$) and core burner ($f$), turbine and core nozzle ($P_{t9}=P_{t2}\Pi\pi_b\pi_t\pi_n$, hot gas $\gamma_g$). **Choking check on BOTH nozzles** (§5), each with its own $\gamma$.
5. Update bypass ratio by continuity between bypass throat 18 and choked core 4 (M eq. 9.6, Ex 6B eq. 20). Write $B_i=(P_{ti}/P_{tiD})\sqrt{T_{tiD}/T_{ti}}(A_i/A_{iD})G_i(M_i)/G_i(M_{iD})$:
   $$\alpha=\alpha_D\frac{B_{18}}{B_4}=\alpha_D\frac{\pi_f/\pi_{fD}}{\Pi/\Pi_D}\sqrt{\frac{T_{t4}/T_{t13}}{(T_{t4}/T_{t13})_D}}\frac{A_{18}}{A_{18D}}\frac{G_c(M_{18})}{G_c(M_{18D})}.$$
   For a variable exit $A_{19}$ with fixed sonic throat 18, use station 18 ($A_{18}/A_{18D}=1$, $G_c(1)$) — never use station 19 while omitting $A_{19}/A_{19D}$!
6. Update $\tau_f$ from the chosen closure and $\tau_t,\pi_t$ from §5 (unchanged if core throat 8 stays choked). Repeat from step 3 until $|\Delta\tau_f|<10^{-4}$ and $|\Delta\tau_t|<10^{-4}$. Under the power split, **average old and new $\tau_f$ from the first pass** ($\tau_f\leftarrow\tfrac12(\tau_{f,\mathrm{old}}+\tau_{f,\mathrm{new}})$): without averaging, the loop oscillates and converges slowly by hand.
7. Rebuild the final station table with converged $\tau_f$, compute $\dot m_a=\dot m_{aD}(\Pi/\Pi_D)(P_{t2}/P_{t2D})\sqrt{T_{t4D}/T_{t4}}$, $\dot m_0=(1+\alpha)\dot m_a$, $V_9, V_{19}$, thrust $F$ and TSFC (§1).

**Worked example (constant power split, no map reading, shared §7 data).** Design: $\alpha_D=6$, $\tau_{fD}=1.15$ ($\pi_{fD}=1.55771$), $\tau_{OD}=2.80$, $\Pi_D=26$, turbine $(0.666391,0.134417)$. New $T_{t4}=1760$ K ($r=1.10$), matched CD exits with fixed sonic throats ($b=1$).
- Core first (does not iterate under constant power split with $b=1$; both $\tau_O$ and $\Pi$ come from the shaft balance and constant design efficiency):
  $$K'=\frac{\alpha_D(\tau_{fD}-1)}{\tau_{OD}-1}=\frac{6(0.15)}{1.80}=0.50,\quad \tau_O=1+(\tau_{OD}-1)r=1+1.80(1.10)=2.98,\quad T_{t3}=250(2.98)=745.0\ \mathrm{K},$$
  $$\Pi=\bigl[1+(\Pi_D^{k_c}-1)r\bigr]^{1/k_c}=\bigl[1+(26^{2/7}-1)1.10\bigr]^{3.5}=31.94,\qquad \frac{\Pi}{\Pi_D}=1.2286.$$
  $f=B(745,1760)=0.035673$, $T_{t5}=1760(0.666391)=1172.85$ K, $P_{t9}=50(31.9429)(0.96)(0.134417)(0.98)=201.97$ kPa.
- Fan–bypass iteration (both throats sonic, $T_{t13}=\tau_f T_{t2}$, so $\alpha=6\frac{\pi_f/1.55771}{1.2286}\sqrt{\frac{1.10(1.15)}{\tau_f}}$ and $\tau_f=1+\frac{0.50(1.98)}{\alpha}=1+\frac{0.99}{\alpha}$):
  - Pass 0 ($\tau_f=1.15$, $\pi_f=1.5577$): $\alpha=6\sqrt{1.10}/1.2286=5.122\implies\tau_{f,\mathrm{new}}=1+0.99/5.122=1.1933$.
  - Pass 1 ($\tau_f=1.1933$, $\pi_f=1.7530$): $\alpha=5.659\implies\tau_{f,\mathrm{new}}=1.1750$.
  - Pass 2 ($\tau_f=1.1750$, $\pi_f=1.6683$): $\alpha=5.427\implies\tau_{f,\mathrm{new}}=1.1824$.
  - Converged: $\tau_f=1.18023$, $\pi_f=1.69234$, $\alpha=5.4931$ (check $\alpha(\tau_f-1)=0.9900$). *(Note: averaging old and new $\tau_f$ from Pass 0 damps the oscillation directly to $1.1716\to1.1777\to1.1795\to1.1802$.)*
- Choking checks (each with its own gas!):
  - Core ($\gamma_g=1.30$): $M_9=L_g(201.97/35)=1.823>1$ (choked!), $V_9=J_g(1172.85,201.97)=985.15$ m/s.
  - Bypass ($\gamma_c=1.40$): $P_{t19}=50(1.69234)(0.98)=82.92$ kPa, $M_{19}=L_c(82.92/35)=1.182>1$ (choked!), $T_{t19}=250(1.18023)=295.06$ K, $V_{19}=J_c(295.06,82.92)=359.83$ m/s.
- Mass flow & performance:
  $$\dot m_a=18\frac{1.2286}{\sqrt{1.10}}=21.085\ \mathrm{kg/s},\quad \dot m_0=(1+5.4931)(21.085)=136.91\ \mathrm{kg/s},$$
  $$F=21.085[1.035673(985.15)+5.4931(359.83)-6.4931(235)]=31.02\ \mathrm{kN},\quad \mathrm{TSFC}=\frac{10^6(0.035673)(21.085)}{31017}=24.25\ \mathrm{mg/(N\cdot s)}.$$

**Common mistakes.** Mixing $\tau_O$ from the shaft balance with $\Pi$ from a map or cap (use one source for both); using station 19 continuity without its moving $A_{19}/A_{19D}$ (use choked throat 18); testing the bypass nozzle with $\gamma_g=1.30$ instead of $\gamma_c=1.40$; forgetting to rebuild the station table from converged $\tau_f$ (Ex 6B p. 6 has a small inconsistency between its converged $\tau_f$ and printed fan totals); forgetting $(1+\alpha)V_0$ in ram drag.

D7 pp. 28–37. M p. 36. Ex 4A Fig. 2, 6B pp. 3–6.

## 10 · Two-spool separate-exhaust turbofan [turbofán de doble eje] · T4

```
0 → inlet 2 → fan 13 → LPC 25 → HPC 3 → burner 4 → HPT 45 → LPT 5 → 8 → 9
              fan 13 → bypass throat 18 → exit 19
HP:  HPT → HPC     /     LP:  LPT → fan (all air) + LPC (core air)
```

**What stays constant and why (M §9 pp. 31–35, Table 9.1).** Fixed areas $A_4, A_{45}, A_8, A_{18}$, efficiencies, recoveries, gas properties, and $1+f$ in ratios. Independent inputs are $M_0, T_0, P_0, T_{t4}$ (plus nozzle settings if variable).
- **HPT is permanently locked** at $(\tau_{tHD},\pi_{tHD})$ because stations 4 and 45 are both choked (M eq. 8.1).
- **LPT** stays at design while core throat 8 stays choked with fixed $A_8$; otherwise it iterates via M eq. (8.2).
- **LP closure — pick the stated model:**
  - *Specific-work proportionality ($K$, M eqs. 9.1–9.4):* fan and LPC sit on the same LP shaft, so both specific works scale as $N_L^2$:
    $$T_{t25}-T_{t13}=K(T_{t13}-T_{t2})\implies K=\left[\frac{\tau_f(\tau_{LC}-1)}{\tau_f-1}\right]_D=\mathrm{const},$$
    $$\tau_f-1=(\tau_{fD}-1)rb_L\frac{1+\alpha_D+K}{1+\alpha+K},\qquad \tau_{LC}=1+K\frac{\tau_f-1}{\tau_f}.$$
    *No-LPC variant (M §9.3 eq. 9.10):* set $K=0$, $\tau_{LC}=\pi_{LC}=1$, so $\tau_f-1=(\tau_{fD}-1)rb_L(1+\alpha_D)/(1+\alpha)$.
  - *Constant power split ($K'$, D7 pp. 32, 36):* bypass fan work stays a fixed fraction $K'$ of core LP compression work from station 2 to 25 ($\alpha(T_{t13}-T_{t2})=K'(T_{t25}-T_{t2})$):
    $$K'=\left[\frac{\alpha(\tau_f-1)}{\tau_f\tau_{LC}-1}\right]_D,\qquad \tau_f\tau_{LC}-1=(\tau_f\tau_{LC}-1)_D\,r\,b_L,\qquad \tau_f=1+K'\frac{\tau_f\tau_{LC}-1}{\alpha},\qquad \tau_{LC}=\frac{\tau_f\tau_{LC}}{\tau_f}.$$
    With $b_L=1$, $\tau_f\tau_{LC}$, $T_{t25}$, $r_H$ and the HPC are found **once**; only $\tau_f$ (hence $\tau_{LC}=(\tau_f\tau_{LC})/\tau_f$) and $\alpha$ iterate with eq. (9.6). **Average the old and new $\tau_f$ from the first pass**, because this loop oscillates and converges slowly without damping.
- **Bypass ratio continuity (M eq. 9.6):** because the fan compresses **both** core and bypass streams from 2 to 13, $\pi_f$ cancels when dividing $\dot m_{18}/\dot m_4$:
  $$\alpha=\alpha_D\frac{(\pi_{LC}\pi_{HC})_D}{\pi_{LC}\pi_{HC}}\sqrt{\frac{T_{t4}/T_{t13}}{(T_{t4}/T_{t13})_D}}\frac{A_{18}}{A_{18D}}\frac{G_c(M_{18})}{G_c(M_{18D})}.$$

**Off-design algorithm (M p. 34, Fig. 9.1).**
1. Solve freestream and inlet ($T_{t2}, P_{t2}$); compute $r=(T_{t4}/T_{t2})/(T_{t4}/T_{t2})_D$.
2. Initialise $\tau_f=\tau_{fD}$, $\tau_{tL}=\tau_{tLD}$, $\pi_{tL}=\pi_{tLD}$ ($b_L=1$), $\alpha=\alpha_D$.
3. Fan & LPC: under constant $K$, $\tau_{LC}=1+K(\tau_f-1)/\tau_f$; under constant $K'$, fix $\tau_f\tau_{LC}=1+(\tau_f\tau_{LC}-1)_D rb_L$ once (for $b_L=1$) and set $\tau_{LC}=(\tau_f\tau_{LC})/\tau_f$. Convert $\pi_f=[1+\eta_f(\tau_f-1)]^{1/k_c}$, $\pi_{LC}=[1+\eta_{LC}(\tau_{LC}-1)]^{1/k_c}$, $T_{t13}=\tau_f T_{t2}$, $T_{t25}=\tau_{LC} T_{t13}$.
4. HPC (M eq. 8.4): $r_H=(T_{t4}/T_{t25})/(T_{t4}/T_{t25})_D=r(T_{t2}/T_{t2D})(T_{t25D}/T_{t25})=r(\tau_{fD}\tau_{LC,D})/(\tau_f\tau_{LC})$, $\tau_{HC}=1+(\tau_{HC,D}-1)r_H$, $\pi_{HC}=[1+\eta_{HC}(\tau_{HC}-1)]^{1/k_c}$, $T_{t3}=\tau_{HC} T_{t25}$, $\Pi=\pi_f\pi_{LC}\pi_{HC}$.
5. Bypass nozzle & **cold choking check** (§5, $\gamma_c$): $P_{t19}=P_{t2}\pi_f\pi_{fn}$, find $M_{18}, M_{19}, P_{19}$.
6. Burner ($f$), HPT (design), LPT (current), core nozzle & **hot choking check** (§5, $\gamma_g$): $P_{t9}=P_{t2}\Pi\pi_b\pi_{tH}\pi_{tL}\pi_n$, find $M_8, M_9, P_9$.
7. Update $\alpha$ from M eq. (9.6).
8. Update $\tau_f$ from M eq. (9.3) (constant $K$) or $\tau_f=1+K'(\tau_f\tau_{LC}-1)/\alpha$ (constant $K'$, D7 p. 36).
9. Update $\tau_{tL},\pi_{tL}$ from M eq. (8.2) (unchanged if core throat 8 stays choked with fixed $A_8$).
10. Return to step 3 until $|\Delta\tau_f|<10^{-4}$ and $|\Delta\tau_{tL}|<10^{-4}$ (under the constant power split, average old and new $\tau_f$ from the first pass).
11. Rebuild final table; compute $\dot m_a$ (M eq. 6.20), $\dot m_0=(1+\alpha)\dot m_a$ (M eq. 9.8), $F$, TSFC, efficiencies, and spool speeds $N_L/N_{LD}=\sqrt{(T_{t13}-T_{t2})/(T_{t13}-T_{t2})_D}$, $N_H/N_{HD}=\sqrt{(T_{t3}-T_{t25})/(T_{t3}-T_{t25})_D}$ (M eq. 9.9).

**Choking check.** Test **both** nozzles with their own $\gamma$. An unchoked bypass throat lowers $G_c(M_{18})/G_c(M_{18D})$ directly inside eq. (9.6) (affecting $\alpha$ and then $\tau_f$); an unchoked core throat changes $Q_L$ in eq. (8.2), altering $b_L$ and feeding back to the LP shaft.

**Worked example (shared §7 data, throttle-back).** Design: $\tau_{fD}=1.14$ ($\pi_{fD}=1.51490$), $\alpha_D=4.0$, $K=1.50\implies\tau_{LC,D}=1+1.5(0.14)/1.14=1.18421$, $T_{t25D}=250(1.14)(1.18421)=337.50$ K, $\tau_{HC,D}=1.75$ ($T_{t3D}=590.625$ K), $\Pi_D=14.1623$, HPT $(0.875224,0.523762)$, LPT $(0.871868,0.514007)$. New $T_{t4}=1504$ K ($r=0.94$), matched CD exits with fixed sonic throats ($b_L=1$).
- **Pass 0** ($\tau_f=1.14$, $\pi_f=1.51490$, $\tau_{LC}=1.18421$, $T_{t25}=337.50$ K): $r_H=0.94$, $\tau_{HC}=1+0.75(0.94)=1.7050$, $\Pi=13.0378$. By eq. (9.6) (both throats sonic),
  $$\alpha=4.0\frac{1.51490/1.51490}{13.0378/14.1623}\sqrt{0.94\frac{1.14}{1.14}}=4.2126,$$
  $$\tau_{f,\mathrm{new}}=1+0.14(0.94)\frac{1+4.0+1.5}{1+4.2126+1.5}=1.12743.$$
- **Pass 1** ($\tau_f=1.12743$, $\pi_f=1.46230$): $\tau_{LC}=1+1.5(0.12743/1.12743)=1.16954$, $T_{t25}=329.65$ K, $r_H=0.94(337.5/329.65)=0.96240$, $\tau_{HC}=1.72180$, $\Pi=12.4996\implies\alpha=4.2650\implies\tau_{f,\mathrm{new}}=1.12644$.
- **Pass 2 $\to$ converged:** $\tau_f=1.12636$, $\pi_f=1.45788$, $\tau_{LC}=1.16828$, $\pi_{LC}=1.59665$, $T_{t25}=328.98$ K, $r_H=0.96436$, $\tau_{HC}=1.72327$, $\pi_{HC}=5.35052$, $\Pi=12.4545$, $\alpha=4.2695$, $T_{t3}=566.91$ K.
- Burner & nozzles: $f=B(566.91,1504)=0.031966$, $T_{t5}=1504(0.875224)(0.871868)=1147.67$ K, $P_{t9}=50(12.4545)(0.96)(0.523762)(0.514007)(0.98)=157.72$ kPa, $P_{t19}=50(1.45788)(0.98)=71.44$ kPa.
- Choking checks: core $M_9=L_g(157.72/35)=1.664>1$ ($V_9=915.32$ m/s); bypass $M_{19}=L_c(71.44/35)=1.063>1$ ($T_{t19}=281.59$ K, $V_{19}=322.99$ m/s). Both sonic throats confirmed!
- Performance & speeds: $\dot m_a=18(12.4545/14.1623)/\sqrt{0.94}=16.327$ kg/s, $\dot m_0=(1+4.2695)(16.327)=86.035$ kg/s,
  $$F=16.327[1.031966(915.32)+4.2695(322.99)-5.2695(235)]=17.72\ \mathrm{kN},\quad \mathrm{TSFC}=\frac{10^6(0.031966)(16.327)}{17719}=29.45\ \mathrm{mg/(N\cdot s)}.$$
  $N_L/N_{LD}=\sqrt{0.12636/0.14}=0.950$, $N_H/N_{HD}=\sqrt{(566.91-328.98)/(590.63-337.50)}=0.970$.
- **Same data under constant power split $K'$ ($r=0.94$, $b_L=1$):**
  $$K'=\frac{4.0(0.14)}{1.14(1.18421)-1}=1.600,\quad \tau_f\tau_{LC}=1+(1.35-1)0.94=1.3290,\quad T_{t25}=250(1.3290)=332.25\ \mathrm{K},$$
  $$r_H=0.94\frac{1.35}{1.3290}=0.9549,\quad \tau_{HC}=1+0.75(0.9549)=1.7161\ (\pi_{HC}=5.2806,\ T_{t3}=570.19\ \mathrm{K}).$$
  Iterating $\tau_f\leftrightarrow\alpha$ with eq. (9.6) and $\tau_{LC}=1.3290/\tau_f$ (averaging old and new $\tau_f$ from Pass 0) converges to $\tau_f=1.1256$, $\tau_{LC}=1.1807$, $\alpha=4.191$, $\Pi=12.67$, $F=17.94$ kN, $\mathrm{TSFC}=29.51$ mg/(N s) — close to the constant-$K$ values ($1.1264, 4.270, 12.45, 17.72$ kN, $29.45$ mg/(N s)).

**Common mistakes.** Including $\pi_f$ in the denominator of eq. (9.6) without putting $\pi_f$ in the numerator (it cancels against $\Pi=\pi_f\pi_{LC}\pi_{HC}$); forgetting to update $T_{t25}$ and $r_H$ inside each iteration; omitting $K$ in $1+\alpha+K$ when an LPC is present; mixing up $N_L$ (from fan rise $T_{t13}-T_{t2}$) and $N_H$ (from HPC rise $T_{t3}-T_{t25}$).

D7 pp. 28–37. M §9 pp. 31–35.

## 11 · Mixed-exhaust turbofan [turbofán de flujos mezclados] · likely

```
0 → inlet 2 → fan 13 → LPC 25 → HPC 3 → burner 4 → HPT 45 → LPT 5 → 6 → mixer 6A → (AB 7) → 8 → 9
              fan 13 → fan duct 16 → mixer 6A
HP:  HPT → HPC     /     LP:  LPT → fan + LPC
```

Short optional extension (M §10, no standalone Ex 4–6 problem). Upstream turbomachinery follows §10 identically. What changes is the back end: no bypass nozzle, and core (6) plus bypass (16) meet in a fixed-area mixer ($A_{6A}=A_6+A_{16}$) ahead of one common exhaust nozzle ($A_{8,\mathrm{dry}}$).

**What stays constant and why (M §10 pp. 37–39).** Fixed areas $A_4, A_{45}, A_6, A_{16}, A_{6A}, A_{8,\mathrm{dry}}$, efficiencies, recoveries ($\pi_{fd},\pi_b,\pi_{AB},\pi_n$), LP work ratio $K$, and **HPT ratios** (choked 4 and 45).
- **LPT ratios are NEVER strictly constant**, even when nozzle 8 is choked! Because the LPT discharges into **subsonic** mixer entry 6, whose Mach $M_6$ shifts off-design (M eq. 10.1):
  $$\pi_{tL}=\pi_{tLD}\sqrt{\frac{\tau_{tL}}{\tau_{tLD}}}\frac{G_g(M_{6D})}{G_g(M_6)}.$$
- **Off-design mixer coupling is static pressure equality (Kutta condition) $P_{16}=P_6$** at the splitter plate (NOT $P_{t16}=P_{t6}$, which is only an on-design approximation).

**Off-design algorithm (M p. 39, Fig. 10.1).**
1. Solve freestream and inlet ($T_{t2}, P_{t2}$).
2. Initialise $\tau_f=\tau_{fD}$, $\alpha=\alpha_D$, $M_6=M_{6D}$, $\tau_{tL}=\tau_{tLD}$.
3. Solve fan, LPC, HPC (§10) and burner ($f$); HPT stays at design.
4. Solve LPT $(\tau_{tL},\pi_{tL})$ from eq. (10.1) using current $M_6$.
5. Apply Kutta condition $P_{16}=P_6$ (M eq. 10.2) to find bypass mixer Mach $M_{16}$:
   $$\frac{P_{t16}}{P_{16}}=\frac{P_{t16}}{P_{t6}}H_g(M_6)^{1/k_g},\qquad \frac{P_{t16}}{P_{t6}}=\frac{\pi_{fd}}{\pi_{LC}\pi_{HC}\pi_b\pi_{tH}\pi_{tL}}.$$
   **Validity check:** require $1<P_{t16}/P_{16}<C_c$ (forward, subsonic bypass entry). If violated, adjust $M_6$ (increase $M_6$ if $P_{t16}/P_{16}\le1$) and return to step 4. Otherwise $M_{16}=L_c(P_{t16}/P_{16})$.
6. Compute mixer bypass ratio $\alpha'=\dot m_{16}/\dot m_6$ and engine bypass ratio $\alpha$ (M eq. 10.3):
   $$\alpha'=\frac{P_{t16}}{P_{t6}}\frac{A_{16}}{A_6}\frac{G_c(M_{16})}{G_g(M_6)}\sqrt{\frac{R_g T_{t6}}{R_c T_{t16}}},\qquad \alpha=\alpha'(1+f).$$
7. Solve the constant-area mixer as on-design (OD §3.8 pp. 20–22): mass-average $c_{p6A}=(c_{p6}+\alpha' c_{p16})/(1+\alpha')$ and $R_{6A}=(R_6+\alpha' R_{16})/(1+\alpha')$, derive $\gamma_{6A}=c_{p6A}/(c_{p6A}-R_{6A})$; energy gives $T_{t6A}=(c_{p6}T_{t6}+\alpha' c_{p16}T_{t16})/[(1+\alpha')c_{p6A}]$; axial momentum $\sum(PA+\dot m V)_{\rm in}=(PA+\dot m V)_{6A}$ gives subsonic $M_{6A}$; continuity gives $\pi_M=P_{t6A}/P_{t6}$.
8. Dry nozzle **choking check** (M eq. 10.5): $(P_{t9}/P_0)_{\rm dry}=\pi_r\pi_d\Pi\pi_b\pi_{tH}\pi_{tL}\pi_M\pi_{AB,\mathrm{dry}}\pi_n$ vs $C_{6A}$ gives $M_8$ ($=1$ if choked, else subsonic). Continuity between 6 and 8 updates $M_6$ (subsonic root, M eq. 10.4):
   $$G_g(M_6)=\frac{\pi_M\pi_{AB,\mathrm{dry}}}{1+\alpha'}\frac{A_{8,\mathrm{dry}}}{A_6}G_{6A}(M_8)\sqrt{\frac{R_g T_{t6}}{R_{6A}T_{t6A}}}.$$
9. Update $\tau_f$ from eq. (9.3).
10. Repeat steps 3–9 until $\tau_f,\alpha,M_6$ converge (relax $\alpha$ and $M_6$ if oscillating).
11. If afterburning, compute $f_{AB}$ and $A_8/A_{8,\mathrm{dry}}$ from M eq. (10.6) with $w=1+\alpha+f$, then nozzle exit and performance.

**Worked example (mixer Kutta coupling and mixture properties).** At one iteration, core entry 6 has $M_6=0.45$, $P_{t6}=140$ kPa, $T_{t6}=950$ K ($\gamma_g=1.30, c_{p6}=1243.67, R_6=287$ J/(kg K)); bypass entry 16 has $P_{t16}=145$ kPa, $T_{t16}=320$ K ($\gamma_c=1.40, c_{p16}=1004.5, R_{16}=287$); $A_{16}/A_6=2.0$, $f=0.030$.
- Kutta check: $P_6=P_{t6}/H_g(M_6)^{1/k_g}=140/(1+0.15\cdot0.45^2)^{13/3}=122.97$ kPa. Set $P_{16}=P_6$, so $P_{t16}/P_{16}=145/122.97=1.1791$. Since $1<1.1791<1.8929$, bypass entry is forward and subsonic:
  $$M_{16}=L_c(1.1791)=\sqrt{5(1.1791^{2/7}-1)}=0.4909.$$
- Bypass ratios ($G_g(0.45)=0.45748$, $G_c(0.4909)=0.50436$):
  $$\alpha'=\frac{145}{140}(2.0)\frac{0.50436}{0.45748}\sqrt{\frac{950}{320}}=3.9348,\qquad \alpha=\alpha'(1+f)=3.9348(1.030)=4.0529.$$
- Mixture properties and total temperature:
  $$c_{p6A}=\frac{1243.67+3.9348(1004.5)}{1+3.9348}=1052.97\ \mathrm{J/(kg\cdot K)},\quad R_{6A}=287,\quad \gamma_{6A}=\frac{1052.97}{1052.97-287}=1.3747,$$
  $$T_{t6A}=\frac{1243.67(950)+3.9348(1004.5)(320)}{(1+3.9348)(1052.97)}=470.79\ \mathrm{K}.$$

**Common mistakes.** Mass-averaging $\gamma$ directly instead of $c_p$ and $R$ (OD p. 21 warns this adds 1–1.5% error in $R_{6A}$); imposing $P_{t16}=P_{t6}$ off-design; assuming a choked nozzle 8 locks the LPT; forgetting $(1+f)$ between $\alpha'$ and $\alpha$.

M §10 pp. 37–40. OD §3.8 pp. 20–22.

## 12 · Turboprop [turbohélice] · T4

```
Two-spool (with LPC):   0 → 2 → LPC 25 → HPC 3 → 4 → HPT 45 → LPT 5 → 8/9   (HP: HPT→HPC, LP: LPT→LPC+gearbox→prop)
Free power turbine:     0 → 2 → C 3 → 4 → HPT 45 → LPT 5 → 8/9              (HP: HPT→C,   LP: LPT→gearbox→prop)
```

**What stays constant and why (M §11 pp. 39–42, D7 pp. 19–26).** Fixed areas $A_4, A_{45}, A_8$, efficiencies (including gearbox $\eta_g$), recoveries, and gas properties.
- **HPT is permanently locked** at $(\tau_{tHD},\pi_{tHD})$ because stations 4 and 45 are choked.
- **Core nozzle is typically convergent and unchoked** ($M_8=M_9<1, P_9=P_0$) because the LPT extracts most of the enthalpy to turn the propeller. Therefore **LPT ratios usually vary** off-design via M eq. (8.2) — check $NPR$ vs $C_g$ every pass!
- **Delivered shaft power** (M eq. 11.1): $\dot W_p=\eta_g(\eta_{mL}\dot W_{tL}-\dot W_{LC})$, using $\eta_g$ once. (Ex 6A writes the balance *before* the gearbox and multiplies by $\eta_g$ for thrust; because $\eta_g$ is constant, the ratio $\dot W_p/\dot W_{pD}$ is identical in both.)
- **Two LP arrangements:**
  - *Two-spool with LPC (M §11.1 eqs. 11.2–11.4, D7 p. 24):* assumes constant power split $\dot W_p/\dot W_{LC}=(\dot W_p/\dot W_{LC})_D$, where $\dot W_{LC}=\dot m_a c_{pc}(T_{t25}-T_{t2})$. Then $\eta_{mL}\dot W_{tL}$ is a constant multiple of $\dot W_{LC}$, so LPC obeys the twin-jet equation $\tau_{LC}=1+(\tau_{LC,D}-1)r b_L$ (M eq. 8.6), and
    $$\frac{\dot W_p}{\dot W_{pD}}=\frac{\dot m_a}{\dot m_{aD}}\frac{T_{t2}(\tau_{LC}-1)}{[T_{t2}(\tau_{LC}-1)]_D}=\frac{\dot m_a}{\dot m_{aD}}\frac{T_{t4}}{T_{t4D}}\frac{1-\tau_{tL}}{1-\tau_{tLD}}.$$
  - *Free power turbine, no LPC (M §11.2 eq. 11.5, D7 p. 23):* set $T_{t25}=T_{t2}$ ($\tau_{LC}=\pi_{LC}=1$); the core gas generator solves HPC directly from $r$ (independent of LPT!), and $\dot W_p/\dot W_{pD}=(\dot m_a/\dot m_{aD})(T_{t4}/T_{t4D})b_L$. (If the nozzle stays choked, $b_L=1$.)

**Propeller thrust, efficiency and momentum theory (OD §§8–9 pp. 68–72).**
- In flight: $F_p=\eta_{\rm prop}\dot W_p/V_0$, with the course efficiency model (OD eq. 9.12):
  $$\eta_{\rm prop}=\begin{cases} 10 M_0\,\eta_{p,\max} & M_0\le0.1,\\ \eta_{p,\max} & 0.1<M_0\le0.7,\\ \left(1-\dfrac{M_0-0.7}{3}\right)\eta_{p,\max} & 0.7<M_0\le0.85.\end{cases}$$
  At low speed ($M_0\le0.1$), the linear efficiency $\eta_{\rm prop}=10M_0\eta_{p,\max}$ cancels $M_0$ in $F_p=\eta_{\rm prop}\dot W_p/(M_0 a_0)$, yielding a flat static limit $F_{p,\mathrm{lin}}=10\eta_{p,\max}\dot W_p/a_0$ (with $a_0=\sqrt{\gamma_c R_c T_0}$). **Feasibility test:** accept this linear value **only** if the implied figure of merit satisfies $FM=F^{3/2}/(\sqrt{2\rho_0 A_d}\,\dot W_p)\le1$ (and in flight $\eta_L=F_p v_p/\dot W_p\le1$). Whenever it fails, the linear result is physically impossible — use actuator-disc momentum theory at static/low speed (OD eq. 8.31, Ex 1B part 2c):
  $$F_{\rm static}=(2\rho_0 A_d)^{1/3}(FM\,\dot W_p)^{2/3},\qquad FM\approx0.75\qquad(\text{check in flight: }\eta_L=F_p v_p/\dot W_p\le1).$$
  *(Check on this section's disc: $A_d=12\ \mathrm{m}^2$, $\dot W_p=3.505$ MW, $\rho_0=0.5481\ \mathrm{kg/m}^3$, $a_0=299.01$ m/s gives $F_{p,\mathrm{lin}}=100.8$ kN with $FM=2.52>1$ — impossible! Even an ideal $FM=1$ disc yields only $54.5$ kN, and $FM=0.75$ gives $45.0$ kN; in flight the linear/flat model remains infeasible with $\eta_L>1$ up to $M_0\approx0.36$.)*
- Total thrust $F=F_p+F_{\rm jet}$, where $F_{\rm jet}=\dot m_a[(1+f)V_9-V_0]+(P_9-P_0)A_9$; $\mathrm{TSFC}=f\dot m_a/F$.
- Propeller stream (disc area $A_d$, $\rho_0=P_0/(R_c T_0)$):
  $$v_p=\frac{V_0+\sqrt{V_0^2+2F_p/(\rho_0 A_d)}}{2},\quad a=\frac{v_p}{V_0}-1,\quad v_{\rm prop}=2v_p-V_0,\quad \dot W_D=F_p v_p,\quad \eta_L=\frac{\dot W_D}{\dot W_p}=\eta_{\rm prop}(1+a)\le1,\quad \beta=\frac{\rho_0 A_d v_p}{\dot m_a}.$$
  Here $\beta$ is an **output**, not a design input. Efficiencies use **disc power $\dot W_D$** (never shaft power $\dot W_p$ and never both): $\Delta\dot E_k=\tfrac12\dot m_a[(1+f)V_9^2-V_0^2]+\dot W_D$, $\eta_T=\Delta\dot E_k/(\dot m_f h_{PR})$, $\eta_P=FV_0/\Delta\dot E_k$, $\eta_O=\eta_T\eta_P$.

**Off-design algorithm (M p. 41, Fig. 11.1).**
1. Solve freestream and inlet ($T_{t2}, P_{t2}, T_0, M_0, V_0$).
2. Fix HPT at design; initialise LPT at design ($\tau_{tL}=\tau_{tLD},\pi_{tL}=\pi_{tLD}$).
3. Solve LPC (eq. 8.6, skip if free turbine), HPC (eq. 8.4) and burner ($f$).
4. Solve core nozzle ($P_{t9}=P_{t2}\Pi\pi_b\pi_{tH}\pi_{tL}\pi_n$) and perform **choking check** ($NPR$ vs $C_g$ for convergent nozzle).
5. If $M_8\ne M_{8D}$ (or $A_8\ne A_{8D}$), update LPT via M eq. (8.2) and return to step 3 until $|\Delta\tau_{tL}|<10^{-4}$.
6. Compute $\dot m_a$, $\dot W_p$ (eq. 11.4 or 11.5), $\eta_{\rm prop}(M_0)$, $F_p$, $F_{\rm jet}$, $F$, TSFC, and (if $A_d$ given) $v_p, \dot W_D, \beta, \eta_T, \eta_P, \eta_O$.

**Worked example (free power turbine, shared §7 data, convergent core nozzle).** Design: no LPC ($\tau_{LC,D}=1$), $\tau_{HC,D}=2.40$ ($\Pi_D=15.5437$, $T_{t3D}=600$ K), $\dot W_{pD}=3.96$ MW ($220$ kW per kg/s of $\dot m_{aD}=18$ kg/s), $\eta_g=0.98$, $\eta_{p,\max}=0.86$, $A_d=12$ m², HPT $(0.827432,0.397541)$, LPT $(0.866830,0.499625)$, choked design convergent nozzle ($M_{8D}=1$, $NPR_D=4.15>1.832$). New $T_{t4}=1520$ K ($r=0.95$).
- Gas generator (no LPC $\implies r_H=r=0.95$):
  $$\tau_{HC}=1+(\tau_{HC,D}-1)r=1+1.40(0.95)=2.3300,\quad \Pi=C(2.33,0.85)=14.1151,\quad T_{t3}=250(2.33)=582.5\ \mathrm{K}.$$
  $f=B(582.5,1520)=0.032086$.
- Turbines & **choking check** (try $b_L=1$): $T_{t5}=1520(0.827432)(0.866830)=1090.21$ K, $P_{t9}=50(14.1151)(0.96)(0.397541)(0.499625)(0.98)=131.88$ kPa.
  $$NPR=\frac{P_{t9}}{P_0}=\frac{131.88}{35}=3.768>C_g=1.8324\implies M_8=M_9=1\ (\text{choked confirmed, }b_L=1).$$
- Core jet (retaining pressure thrust!): $P_9=P_{t9}/C_g=131.88/1.8324=71.97$ kPa, $T_9=1090.21/1.15=948.01$ K, $V_9=\sqrt{1.3(287)(948.01)}=594.73$ m/s.
  $$\dot m_a=18\frac{14.1151}{15.5437}\frac{1}{\sqrt{0.95}}=16.770\ \mathrm{kg/s},\quad A_9=\frac{\dot m_a(1+f)\sqrt{R_g T_{t5}}}{P_{t9}G_g(1)}=\frac{16.770(1.032086)\sqrt{287(1090.21)}}{131880(0.66726)}=0.1100\ \mathrm{m^2},$$
  $$F_{\rm jet}=\dot m_a[(1+f)V_9-V_0]+(P_9-P_0)A_9=16.770[1.032086(594.73)-235]+(71971-35000)(0.11002)=10.42\ \mathrm{kN}.$$
- Propeller power & thrust:
  $$\dot W_p=\dot W_{pD}\frac{\dot m_a}{\dot m_{aD}}\frac{T_{t4}}{T_{t4D}}b_L=3.96\left(\frac{16.770}{18}\right)(0.95)(1)=3.505\ \mathrm{MW}.$$
  With $M_0=0.7859\in(0.7,0.85]$, $\eta_{\rm prop}=0.86[1-(0.7859-0.7)/3]=0.8354$,
  $$F_p=\frac{\eta_{\rm prop}\dot W_p}{V_0}=\frac{0.8354(3.505\cdot10^6)}{235}=12.46\ \mathrm{kN},\quad F=F_p+F_{\rm jet}=22.88\ \mathrm{kN},\quad \mathrm{TSFC}=\frac{10^6(0.032086)(16.770)}{22880}=23.52\ \mathrm{mg/(N\cdot s)}.$$
- Stream & efficiencies ($A_d=12$ m², $\rho_0=0.5481$ kg/m³): $v_p=(235+\sqrt{235^2+2(12459)/(0.5481\cdot12)})/2=238.96$ m/s, $\beta=\rho_0 A_d v_p/\dot m_a=93.7$, $\dot W_D=F_p v_p=2.977$ MW ($\eta_L=0.850\le1$), $\eta_T=24.1\%$, $\eta_P=96.4\%$, $\eta_O=23.2\%$.

**Common mistakes.** Accepting the linear static limit $10\eta_{p,\max}\dot W_p/a_0$ without testing $FM\le1$ (use momentum theory with $FM\approx0.75$ when unfeasible); using $r=(T_{t4}/T_{t2})/(T_{t4}/T_{t2})_D$ instead of $T_{t4}/T_{t4D}$ in $\dot W_p/\dot W_{pD}$ when $T_{t2}\ne T_{t2D}$; dropping $(P_9-P_0)A_9$ when the convergent nozzle chokes; evaluating $\eta_{\rm prop}$ at the design Mach instead of the new flight Mach; putting $\dot W_p$ instead of $\dot W_D$ into $\eta_T$; applying $\eta_g$ twice.

D7 pp. 19–26. M §11 pp. 39–42. OD §§8–9 pp. 68–72.

## 13 · Propfan and open rotor [propfan y rotor abierto] · T4

```
Unducted (Ex 6A, α2=0):  0 → 2 → LPC 25 → HPC 3 → 4 → HPT 45 → LPT 5 → 8/9   (HP: HPT→HPC, LP: LPT→LPC+gearbox→rotor)
Ducted (M §12, α2>0):    add fan 2 → 13 → bypass 18/19 on LP ahead of LPC     (LP: LPT→fan+LPC+gearbox→rotor)
```

**What stays constant and why (M §12 pp. 43–45, D7 pp. 38–45, Ex 6A).** Fixed areas ($A_4, A_{45}, A_8$, plus $A_{18}$ if ducted), efficiencies, recoveries, and gas properties.
- **HPT is permanently locked** at $(\tau_{tHD},\pi_{tHD})$ (choked 4 and 45).
- **Two distinct stream ratios (OD §10.1):** $\alpha_2=\dot m_{\rm sec}/\dot m_{\rm core}$ is the **ducted** fan bypass ratio (geometry-fixed; $\alpha_2=0$ in Ex 6A's rear unducted open rotor). $\alpha_1$ (written $\beta$ in Ex 6A) $=\dot m_{\rm prop}/\dot m_{\rm jet}$ is the **unducted** rotor stream ratio — an output of momentum theory, not a design input!
- **LP power split (M eq. 12.1–12.3, D7 pp. 42–43):** rotor power keeps a fixed ratio to LP compression power $\dot W_{LP}=\dot m_{\rm core}c_{pc}[(1+\alpha_2)(T_{t13}-T_{t2})+(T_{t25}-T_{t13})]$.
  - *Ducted ($\alpha_2>0$):* fan and LPC share LP speed ($K$ constant, eq. 9.1). The constant cancels in the LP balance, giving the two-spool turbofan equation with $\alpha_2$ (M eq. 12.2):
    $$\tau_f-1=(\tau_{fD}-1)rb_L\frac{1+\alpha_{2D}+K}{1+\alpha_2+K},\qquad \frac{\dot W_p}{\dot W_{pD}}=\frac{\dot m_{\rm core}}{\dot m_{\rm core,D}}\frac{T_{t2}(\tau_f-1)(1+\alpha_2+K)}{[T_{t2}(\tau_f-1)(1+\alpha_2+K)]_D}=\frac{\dot m_{\rm core}}{\dot m_{\rm core,D}}\frac{T_{t4}}{T_{t4D}}b_L.$$
    (The second equality follows algebraically from substituting eq. 12.2, matching D7 pp. 42–43!)
  - *Unducted ($\alpha_2=0$, Ex 6A):* no fan or bypass nozzle; reduces identically to the two-spool turboprop (§12), with constant power split $C=(\dot W_p/\dot W_{LC})_D$ cancelling in the LP balance to give $\tau_{LC}-1=(\tau_{LC,D}-1)r b_L$ and $\dot W_p/\dot W_{pD}=(\dot m_a/\dot m_{aD})(T_{t4}/T_{t4D})b_L$.
- **LPT changes whenever $M_8\ne M_{8D}$:** in Ex 6A the core nozzle is subsonic at SLS design ($M_{9D}=0.53$) and **chokes** at cruise ($M_9=1.0$). Because $G_g(1)>G_g(M_{9D})$, $Q_L/Q_{LD}>1$, so $\tau_{tL}$ and $\pi_{tL}$ **fall** ($b_L>1$: more LPT work per unit mass!), raising $\tau_{LC}$ and rotor power while lowering $r_H$ and $\tau_{HC}$!

**Off-design algorithm (M p. 44, Fig. 12.1; Ex 6A p. 4).**
1. Solve freestream and inlet ($T_{t2}, P_{t2}, T_0, M_0, V_0$).
2. Fix HPT at design; initialise $\tau_{tL}=\tau_{tLD},\pi_{tL}=\pi_{tLD}$ (plus $\tau_f=\tau_{fD},\alpha_2=\alpha_{2D}$ if ducted).
3. Solve (fan if ducted), LPC (eq. 9.4 if ducted, eq. 8.6 if unducted), HPC (eq. 8.4) and burner ($f$).
4. Solve core nozzle (and bypass nozzle if ducted) and perform **choking check(s)** (§5).
5. Update $\alpha_2$ (eq. 9.6) and $\tau_f$ (eq. 12.2) if ducted; update LPT $(\tau_{tL},\pi_{tL})$ via M eq. (8.2) if $M_8\ne M_{8D}$. Return to step 3 until $|\Delta\tau_{tL}|<10^{-4}$ (and $|\Delta\tau_f|<10^{-4}$ if ducted).
6. Compute $\dot m_{\rm core}$, $\dot W_p$ (eq. 12.3), $\eta_{\rm prop}(M_0)$, $F_p=\eta_{\rm prop}\dot W_p/V_0$, $F_{\rm jet}$ (core, plus bypass if ducted), total $F=F_p+F_{\rm jet}$, $\mathrm{TSFC}=f\dot m_{\rm core}/F$, and (if $A_d$ given) $v_p, \alpha_1\ (\text{or }\beta), \dot W_D, \eta_T, \eta_P, \eta_O$. *(Note: Ex 6A does not repeat the disc area in its statement — take $A_d=12.03\ \mathrm{m}^2$ from Ex 1B.)*

**Worked example (unducted dual-spool open rotor with unchoked $\to$ choked regime change, style of Ex 6A, shared §7 data).** Design: $\alpha_2=0$, $\tau_{LC,D}=1.60$ ($T_{t25D}=400$ K), $\tau_{HC,D}=1.70$ ($T_{t3D}=680$ K), $\Pi_D=21.6811$, $\dot W_{pD}=7.56$ MW ($420$ kW per kg/s of $\dot m_{aD}=18$ kg/s), $\eta_g=0.98$, $\eta_{p,\max}=0.86$, $A_d=12$ m², HPT $(0.861680,0.485249)$, LPT $(0.669408,0.137547)$, **subsonic** fixed convergent core nozzle $M_{9D}=0.65$ ($G_g(0.65)=0.58558$, at $P_{0D}=52.16$ kPa; with $P_{t2D}=50$ kPa this design inlet is artificial, $\pi_{dD}\approx0.64$). New cruise condition: $P_0=35$ kPa, $V_0=235$ m/s, $T_{t4}=1680$ K ($r=1.05$).
- **Iteration 1** (guess $M_9=M_{9D}=0.65$, design LPT $b_L=1$):
  $$\tau_{LC}=1+0.60(1.05)(1)=1.6300,\quad T_{t25}=250(1.63)=407.50\ \mathrm{K},\quad r_H=1.05\frac{400}{407.5}=1.03067,$$
  $$\tau_{HC}=1+0.70(1.03067)=1.72147,\quad \Pi=C(1.63,0.85)C(1.72147,0.85)=4.4862(5.3328)=23.924,$$
  $$P_{t9}=50(23.924)(0.96)(0.485249)(0.137547)(0.98)=75.11\ \mathrm{kPa},\quad NPR=\frac{75.11}{35}=2.146>C_g=1.8324.$$
  **Choking check fails the subsonic guess!** The convergent core nozzle chokes ($M_8=M_9=1.0\ne0.65$).
- **LPT rematch (M eq. 8.2):**
  $$\frac{Q_L}{Q_{LD}}=\frac{G_g(1)}{G_g(0.65)}=\frac{0.66726}{0.58558}=1.13949\implies Q_{L,\mathrm{target}}=1.13949\frac{\sqrt{0.669408}}{0.137547}=6.7785.$$
  Solving $\sqrt{\tau_{tL}}/[1-(1-\tau_{tL})/0.90]^{13/3}=6.7785$ gives $\tau_{tL}=0.650701$, $\pi_{tL}=0.119011$, $b_L=(1-0.650701)/(1-0.669408)=1.05658$.
- **Iteration 2** (with $b_L=1.05658$):
  $$\tau_{LC}=1+0.60(1.05)(1.05658)=1.66565,\quad T_{t25}=416.41\ \mathrm{K},\quad r_H=1.05\frac{400}{416.41}=1.00862,$$
  $$\tau_{HC}=1+0.70(1.00862)=1.70603,\quad \Pi=4.80372(5.18251)=24.8953,\quad T_{t3}=710.41\ \mathrm{K},$$
  $$f=B(710.41,1680)=0.033985,\quad T_{t5}=1680(0.861680)(0.650701)=941.97\ \mathrm{K},$$
  $$P_{t9}=50(24.8953)(0.96)(0.485249)(0.119011)(0.98)=67.63\ \mathrm{kPa},\quad NPR=\frac{67.63}{35}=1.932>1.8324.$$
  Choked ($M_9=1$) is **confirmed**! Converged in 2 iterations!
- **Performance:** $\dot m_a=18(24.8953/21.6811)/\sqrt{1.05}=20.170$ kg/s, $P_9=67.63/1.8324=36.91$ kPa, $T_9=941.97/1.15=819.10$ K, $V_9=552.82$ m/s, $A_9=20.170(1.033985)\sqrt{287(941.97)}/(67630\cdot0.66726)=0.2403$ m², $F_{\rm jet}=20.170[1.033985(552.82)-235]+(36907-35000)(0.2403)=7.25$ kN.
  $$\dot W_p=7.56\left(\frac{20.170}{18}\right)(1.05)(1.05658)=9.398\ \mathrm{MW},\qquad F_p=\frac{0.8354(9.398\cdot10^6)}{235}=33.41\ \mathrm{kN},$$
  $$F=33.41+7.25=40.66\ \mathrm{kN},\qquad \mathrm{TSFC}=\frac{10^6(0.033985)(20.170)}{40657}=16.86\ \mathrm{mg/(N\cdot s)}.$$
  With $A_d=12$ m²: $v_p=245.35$ m/s, $\beta=\alpha_1=\rho_0 A_d v_p/\dot m_a=80.0$, $\dot W_D=8.20$ MW ($\eta_L=0.872$), $\eta_T=36.7\%$, $\eta_P=88.3\%$, $\eta_O=32.4\%$.

**Common mistakes.** Keeping design LPT ratios just because the new nozzle is choked (ignoring that $M_{9D}<1$!); using total external rotor flow $(1+\beta)\dot m_a$ instead of core flow $(1+f)\dot m_a$ to size $A_4$; adding a bypass nozzle thrust term to an unducted open rotor ($\alpha_2=0$); forgetting to recompute $r_H$ and $\tau_{HC}$ after the LPT updates; adding both $\dot W_p$ and $\dot W_D$ to kinetic output.

D7 pp. 38–45. M §12 pp. 43–45. OD §10 pp. 76–79. Ex 6A pp. 1–5.
