const container = document.getElementById('planet-container');

// 1. Setup Scene & Camera using the container's dimensions
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
camera.position.z = 5;

// 2. Setup Renderer with alpha: true so your dark webpage background shows through
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(container.clientWidth, container.clientHeight);
container.appendChild(renderer.domElement);

// 3. Create Planet Sphere
const geometry = new THREE.SphereGeometry(1.8, 32, 32);
const textureLoader = new THREE.TextureLoader();
const texture = textureLoader.load('https://wikimedia.org');
const material = new THREE.MeshStandardMaterial({ map: texture });
const planet = new THREE.Mesh(geometry, material);

// Optional: Give the planet a realistic axial tilt
planet.rotation.z = 0.3;
scene.add(planet);

// 4. Add Lighting
const light = new THREE.DirectionalLight(0xffffff, 1.5);
light.position.set(5, 3, 5);
scene.add(light);

// Subtle ambient light so the dark side isn't pitch black
const ambientLight = new THREE.AmbientLight(0x404040, 0.8);
scene.add(ambientLight);

// 5. Animation Loop
function animate() {
  requestAnimationFrame(animate);
  planet.rotation.y += 0.005;
  renderer.render(scene, camera);
}
animate();
