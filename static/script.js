const PACKAGES = [
      { id: 1, title: "Goa Beach Escape", region: "Beach", days: "3D / 2N", price: 12999, priceDisplay: "₹12,999", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=60", desc: "Sun, sand and laid-back fun on Goa's famous beaches." },
      { id: 2, title: "Manali Adventure Trip", region: "North", days: "5D / 4N", price: 24999, priceDisplay: "₹24,999", img: "https://images.unsplash.com/photo-1597167231350-d057a45dc868?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8bWFuYWxpfGVufDB8fDB8fHww", desc: "Mountains, rivers and thrilling outdoor activities." },
      { id: 3, title: "Kerala Backwaters", region: "South", days: "4D / 3N", price: 19999, priceDisplay: "₹19,999", img: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=60", desc: "Relaxing houseboat stays and scenic backwaters." },
      { id: 4, title: "Rajasthan Heritage Tour", region: "North", days: "6D / 5N", price: 29999, priceDisplay: "₹29,999", img: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cmFqYXN0aGFufGVufDB8fDB8fHww", desc: "Historic forts, palaces, and royal experiences." },
      { id: 5, title: "Andaman Island Retreat", region: "Beach", days: "4D / 3N", price: 21999, priceDisplay: "₹21,999", img: "https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=1200&q=60", desc: "Crystal clear waters and underwater adventures." },
      { id: 6, title: "Coorg Coffee & Nature", region: "South", days: "3D / 2N", price: 10999, priceDisplay: "₹10,999", img: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1200&q=60", desc: "Lush hills, coffee estates, and peaceful walks." }
    ];

    function formatPrice(x){ return '₹' + x.toLocaleString('en-IN'); }

    const cardsGrid = document.getElementById('cards-grid');
    const packageSelect = document.getElementById('package-select');

    function makeCardHTML(pkg){
      return `
        <article class="card" role="listitem" data-id="${pkg.id}" data-region="${pkg.region}" data-price="${pkg.price}">
          <div class="card-media" style="background-image:url('${pkg.img}')"></div>
          <div class="card-body">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px;">
              <div>
                <div style="font-weight:800; font-size:16px">${pkg.title}</div>
                <div class="duration">${pkg.days} • ${pkg.region}</div>
              </div>
              <div style="text-align:right">
                <div class="price">${pkg.priceDisplay}</div>
                <div style="font-size:12px; color:var(--muted)">${pkg.desc}</div>
              </div>
            </div>

            <div class="card-actions">
              <button class="btn btn-outline" onclick="viewDetails(${pkg.id})">Details</button>
              <div style="display:flex; gap:8px">
                <button class="btn btn-primary" onclick="bookNow(${pkg.id})">Book Now</button>
              </div>
            </div>
          </div>
        </article>`;
    }

    function renderGrid(list){
      cardsGrid.innerHTML = list.map(makeCardHTML).join('');
      packageSelect.innerHTML = list.map(p => `<option value="${p.id}">${p.title} — ${p.priceDisplay}</option>`).join('');
    }

    renderGrid(PACKAGES);

    const navLinks = document.querySelectorAll('nav .nav-link');
    navLinks.forEach(n => n.addEventListener('click', (e) => {
      navLinks.forEach(x => x.classList.remove('active'));
      n.classList.add('active');
      const section = n.dataset.nav;
      if(section === 'home'){
        window.scrollTo({top:0, behavior:'smooth'});
      } else if(section === 'destinations' || section === 'packages'){
        document.getElementById('packages-section').scrollIntoView({behavior:'smooth'});
      } else if(section === 'booking'){
        document.getElementById('booking-section').scrollIntoView({behavior:'smooth'});
      }
    }));

    const chips = document.querySelectorAll('.chip');
    let activeRegion = 'All';
    chips.forEach(chip => {
      chip.addEventListener('click', () => {
        chips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        activeRegion = chip.dataset.filterRegion;
        applyFilters();
      });
    });
    document.querySelector('.chip[data-filter-region="All"]').classList.add('active');

    document.getElementById('budget-filter').addEventListener('change', applyFilters);

    function applyFilters(){
      const budget = document.getElementById('budget-filter').value;
      let filtered = PACKAGES.slice();

      if(activeRegion && activeRegion !== 'All'){
        filtered = filtered.filter(p => p.region === activeRegion);
      }

      if(budget && budget !== 'any'){
        const [min, max] = budget.split('-').map(Number);
        filtered = filtered.filter(p => p.price >= min && p.price <= max);
      }

      const q = (document.getElementById('search-destination').value || '').trim().toLowerCase();
      if(q){
        filtered = filtered.filter(p => p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) || p.region.toLowerCase().includes(q));
      }

      renderGrid(filtered);
    }

    document.getElementById('search-btn').addEventListener('click', () => {
      applyFilters();
      const hero = document.querySelector('.hero');
      hero.animate([{transform:'scale(1)'},{transform:'scale(0.997)'}], {duration:160, iterations:1});
    });

    function viewDetails(id){
      const p = PACKAGES.find(x => x.id === id);
      alert(`${p.title}\n\n${p.desc}\n\nDuration: ${p.days}\nPrice: ${p.priceDisplay}\n\n(Details UI placeholder)`);
    }

    function bookNow(id){
      
      packageSelect.value = id;
      document.getElementById('booking-section').scrollIntoView({behavior:'smooth'});
      
      const bookCard = document.querySelector('.booking-card');
      bookCard.animate([{boxShadow:'0 6px 20px rgba(16,24,40,0.06)'},{boxShadow:'0 20px 60px rgba(16,24,40,0.12)'}], {duration:300, iterations:1});
    }

    document.getElementById('submit-book').addEventListener('click', (e) => {
      const fullname = document.getElementById('fullname').value.trim();
      const email = document.getElementById('email').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const travellers = document.getElementById('trav').value;
      const date = document.getElementById('date').value;
      const packageId = document.getElementById('package-select').value;

      if(!fullname || !email || !phone || !date){
        alert('Please complete required fields: Name, Email, Phone and Date.');
        return;
      }
      showSuccessModal();
      
    });

    document.getElementById('reset-book').addEventListener('click', () => {
      document.getElementById('fullname').value = '';
      document.getElementById('email').value = '';
      document.getElementById('phone').value = '';
      document.getElementById('trav').value = 2;
      document.getElementById('date').value = '';
      document.getElementById('message').value = '';
    });

    function showSuccessModal(){
      const m = document.getElementById('success-modal');
      m.style.display = 'flex';
      document.getElementById('close-success').focus();
    }
    document.getElementById('close-success').addEventListener('click', () => {
      document.getElementById('success-modal').style.display = 'none';
    });

   
    window.addEventListener('keydown', (e) => {
      if((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k'){ search
        e.preventDefault();
        document.getElementById('search-destination').focus();
      }
    });

    document.getElementById('success-modal').addEventListener('click', (ev) => {
      if(ev.target.id === 'success-modal'){
        document.getElementById('success-modal').style.display = 'none';
      }
    });

    if(!packageSelect.value) packageSelect.value = PACKAGES[0].id;