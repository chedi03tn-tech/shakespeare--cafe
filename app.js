// Shakespeare Café V2 - Robust Logic
console.log("Act 1: Init");

// --- DATA: Embedded Menu (No Fetch Required) ---
const MENU_DATA = {
    coffee: [
        { id: 101, name: 'Hamlet', description: 'Classic Espresso. To drink or not to drink.', price: 4.50 },
        { id: 102, name: 'Macbeth', description: 'Dark Strong Coffee. Sleep no more.', price: 5.00 },
        { id: 103, name: 'Romeo', description: 'Sweet Cappuccino. A rose by any other name.', price: 5.50 },
        { id: 104, name: 'Juliet', description: 'Romantic Latte. Parting is such sweet sorrow.', price: 5.50 },
        { id: 105, name: 'Othello', description: 'Black Americano. Green-eyed monster.', price: 5.00 }
    ],
    milkshakes: [
        { id: 201, name: 'Lady Macbeth', description: 'Vanilla White. Out, damned spot!', price: 7.00 },
        { id: 202, name: 'The Moor', description: 'Rich Chocolate depth.', price: 7.00 },
        { id: 203, name: 'Ophelia', description: 'Strawberry Pink. Sweets to the sweet.', price: 7.50 },
        { id: 205, name: 'Oreo Tempest', description: 'Cookies & Cream storm.', price: 8.00 }
    ],
    frappuccino: [
        { id: 301, name: 'Iced Coffee', description: 'Chilled awakening.', price: 6.50 },
        { id: 303, name: 'Caramel Crunch', description: 'Sweet caramel ice.', price: 7.50 },
        { id: 305, name: 'Oreo Freeze', description: 'The cookie crumble.', price: 7.50 }
    ],
    soft_drinks: [
        { id: 401, name: 'Coca-Cola', description: 'Classic Refreshment.', price: 3.00 },
        { id: 402, name: 'Red Bull', description: 'Energy Drink.', price: 5.00 },
        { id: 407, name: 'Water (Large)', description: 'Still Water.', price: 3.00 }
    ],
    food: [
        { id: 501, name: 'Croissant', description: 'Buttery classic.', price: 3.50 },
        { id: 502, name: 'Choco Croissant', description: 'Filled with dark chocolate.', price: 4.00 },
        { id: 507, name: 'Cheesecake', description: 'New York style.', price: 6.50 }
    ],
    chicha: [
        { id: 601, name: 'Apple Classic', description: 'Traditional Double Apple.', price: 15.00 },
        { id: 602, name: 'Mint Breeze', description: 'Pure refreshing mint.', price: 15.00 },
        { id: 605, name: 'Blue Mist', description: 'Blueberry & Mint (Premium).', price: 20.00 },
        { id: 608, name: 'Shakespeare’s Mix', description: 'Secret House Special.', price: 25.00 }
    ]
};

// --- APP LOGIC ---
document.addEventListener('DOMContentLoaded', () => {

    // 1. Render Categories
    const catGrid = document.getElementById('category-grid');
    const categories = Object.keys(MENU_DATA);

    categories.forEach(cat => {
        const div = document.createElement('div');
        div.className = `category-card ${cat === 'chicha' ? 'highlight' : ''}`;
        div.innerHTML = `
            <h3>${cat === 'soft_drinks' ? 'Soft Drinks' : cat.charAt(0).toUpperCase() + cat.slice(1)}</h3>
            <p>${getCategoryTagline(cat)}</p>
        `;
        div.onclick = () => showCategory(cat);
        catGrid.appendChild(div);
    });

    function getCategoryTagline(cat) {
        if (cat === 'coffee') return 'Classics & Signatures';
        if (cat === 'milkshakes') return 'Creamy Dreams';
        if (cat === 'chicha') return 'Premium Clouds';
        return 'Theatrical Flavor';
    }

    // 2. Menu Display Logic
    const menuSection = document.getElementById('menu-categories');
    const displaySection = document.getElementById('menu-display');
    const productList = document.getElementById('product-list');
    const menuTitle = document.getElementById('menu-title');

    function showCategory(cat) {
        menuTitle.innerText = cat === 'soft_drinks' ? 'Soft Drinks' : cat.charAt(0).toUpperCase() + cat.slice(1);
        productList.innerHTML = '';

        MENU_DATA[cat].forEach(item => {
            const el = document.createElement('div');
            el.className = 'product-card';
            el.innerHTML = `
                <div class="product-name">${item.name}</div>
                <div class="product-desc">${item.description}</div>
                <div class="product-price">${item.price.toFixed(2)} DT</div>
                <button class="add-btn" onclick="app.addToCart(${item.id}, '${item.name}', ${item.price})">Add to Act</button>
            `;
            productList.appendChild(el);
        });

        menuSection.style.display = 'none';
        displaySection.classList.remove('hidden');
        displaySection.scrollIntoView({ behavior: 'smooth' });
    }

    document.getElementById('back-to-cats').onclick = () => {
        displaySection.classList.add('hidden');
        menuSection.style.display = 'block';
        menuSection.scrollIntoView({ behavior: 'smooth' });
    };

    // 3. Cart Logic
    const cartPanel = document.getElementById('cart-panel');
    const cartBtn = document.getElementById('cart-btn');
    let cart = [];

    window.app = {
        addToCart: (id, name, price) => {
            cart.push({ id, name, price });
            updateCart();
            cartPanel.classList.add('open');
        }
    };

    function updateCart() {
        const container = document.getElementById('cart-items');
        container.innerHTML = '';
        let total = 0;
        cart.forEach(item => {
            total += item.price;
            container.innerHTML += `<div class="cart-item"><span>${item.name}</span><span>${item.price.toFixed(2)} DT</span></div>`;
        });
        document.getElementById('cart-total').innerText = total.toFixed(2);
        cartBtn.innerHTML = `Cart (${total.toFixed(2)} DT)`;
    }

    document.getElementById('close-cart').onclick = () => cartPanel.classList.remove('open');
    cartBtn.onclick = () => cartPanel.classList.add('open');
    document.getElementById('checkout-btn').onclick = () => {
        if (cart.length > 0) alert("Order Sent to the Kitchen!\n'All's well that ends well.'");
    };

    // 4. 3D & GSAP Init (Safe Mode)
    initVisuals();
});

function initVisuals() {
    try {
        // Remove Loader Animation
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.to('.loader', { opacity: 0, duration: 1.5, delay: 0.5, onComplete: () => document.getElementById('loader').style.display = 'none' })
            .from('.headline', { y: 50, opacity: 0, duration: 1 }, "-=1")
            .from('.cta-button', { y: 30, opacity: 0, duration: 1 }, "-=0.8");

        // Simple 3D Scene
        if (typeof THREE !== 'undefined') {
            const scene = new THREE.Scene();
            scene.fog = new THREE.FogExp2(0x0c0b0b, 0.02);
            const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
            const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('stage'), alpha: true });
            renderer.setSize(window.innerWidth, window.innerHeight);

            // Lights
            const pointLight = new THREE.PointLight(0xd4af37, 1);
            pointLight.position.set(5, 5, 5);
            scene.add(pointLight);
            scene.add(new THREE.AmbientLight(0x404040));

            // Floating Coffee Beans Particles
            const beanGeo = new THREE.SphereGeometry(0.15, 8, 8);
            // Squash sphere to look like a bean
            beanGeo.scale(1, 0.6, 0.8);

            const beanMat = new THREE.MeshStandardMaterial({
                color: 0x6f4e37, // Coffee Brown
                roughness: 0.6,
                metalness: 0.1
            });

            const particles = new THREE.Group();
            for (let i = 0; i < 150; i++) {
                const bean = new THREE.Mesh(beanGeo, beanMat);
                bean.position.set(
                    (Math.random() - 0.5) * 15,
                    (Math.random() - 0.5) * 15,
                    (Math.random() - 0.5) * 10
                );
                bean.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
                bean.userData = {
                    speed: 0.005 + Math.random() * 0.01,
                    rotSpeed: 0.01 + Math.random() * 0.02
                };
                particles.add(bean);
            }
            scene.add(particles);

            camera.position.z = 6;
            camera.position.y = 0;

            // Loop
            function animate() {
                requestAnimationFrame(animate);

                // Animate Beans
                particles.rotation.y += 0.002;
                particles.children.forEach(bean => {
                    bean.rotation.x += bean.userData.rotSpeed;
                    bean.rotation.y += bean.userData.rotSpeed;
                    bean.position.y -= bean.userData.speed;
                    if (bean.position.y < -7) bean.position.y = 7; // Reset to top
                });

                renderer.render(scene, camera);
            }
            animate();

            // Resize
            window.addEventListener('resize', () => {
                camera.aspect = window.innerWidth / window.innerHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(window.innerWidth, window.innerHeight);
            });
        }
    } catch (e) {
        console.warn("Visual init warning:", e);
    }
}
