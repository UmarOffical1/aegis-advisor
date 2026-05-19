    document.addEventListener("DOMContentLoaded", () => {

      /* ───────────── EMAILJS ───────────── */
      emailjs.init("alYn_NkHk4SG8EW2L");

      const form = document.getElementById("contactForm");

      if (form) {
        form.addEventListener("submit", function (e) {
          e.preventDefault();

          const btn = document.getElementById("fsub");
          btn.textContent = "Sending...";

          emailjs.sendForm(
            "service_skq52ne",
            "template_vt4ic3u",
            this
          ).then(() => {
            btn.textContent = "Sent ✓";
            this.reset();

            setTimeout(() => {
              btn.textContent = "Send Enquiry →";
            }, 2500);

          }).catch((err) => {
            console.log(err);
            btn.textContent = "Failed ❌";

            setTimeout(() => {
              btn.textContent = "Send Enquiry →";
            }, 2500);
          });
        });
      }

      /* ───────────── CURSOR ───────────── */
      const cur = document.getElementById('cur');
      const ring = document.getElementById('ring');

      let mx = 0, my = 0, rx = 0, ry = 0;

      if (cur && ring) {

        document.addEventListener('mousemove', (e) => {
          mx = e.clientX;
          my = e.clientY;

          cur.style.left = mx + 'px';
          cur.style.top = my + 'px';
        });

        function animRing() {
          rx += (mx - rx) * 0.12;
          ry += (my - ry) * 0.12;

          ring.style.left = rx + 'px';
          ring.style.top = ry + 'px';

          requestAnimationFrame(animRing);
        }

        animRing();

        document.querySelectorAll('button,a,.pill,.who-item,.svc-row,.price-card,.adv-card,.how-step')
          .forEach(el => {
            el.addEventListener('mouseenter', () => {
              cur.style.width = '20px';
              cur.style.height = '20px';
              ring.style.width = '52px';
              ring.style.height = '52px';
              ring.style.opacity = '0.5';
            });

            el.addEventListener('mouseleave', () => {
              cur.style.width = '12px';
              cur.style.height = '12px';
              ring.style.width = '36px';
              ring.style.height = '36px';
              ring.style.opacity = '1';
            });
          });
      }

      /* ───────────── HAMBURGER MENU ───────────── */
      const menuToggle = document.getElementById("menuToggle");
      const navLinks = document.querySelector(".nav-links");

      if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
          navLinks.classList.toggle("show");
        });

        document.querySelectorAll(".nav-links a").forEach(link => {
          link.addEventListener("click", () => {
            navLinks.classList.remove("show");
          });
        });
      }

      /* ───────────── PAGE SWITCH ───────────── */
      window.showPage = function (id) {
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));

        const page = document.getElementById('page-' + id);
        const nav = document.getElementById('nav-' + id);

        if (page) page.classList.add('active');
        if (nav) nav.classList.add('active');

        window.scrollTo({ top: 0, behavior: 'smooth' });

        if (navLinks) navLinks.classList.remove('show');
      };

      /* ───────────── CALCULATOR ───────────── */
      window.calculateRisk = function () {
        const business = Number(document.getElementById("business").value);
        const savings = Number(document.getElementById("savings").value);
        const safety = Number(document.getElementById("safety").value);

        const total = business + savings + safety;

        let result = "";

        if (total <= 3) {
          result = "🟢 Low Risk - Stable situation";
        } else if (total <= 6) {
          result = "🟡 Medium Risk - Improvements needed";
        } else {
          result = "🔴 High Risk - Immediate action required";
        }

        document.getElementById("result").innerText = result;
      };

    });