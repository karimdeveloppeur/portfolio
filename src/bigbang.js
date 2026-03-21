
import * as THREE from 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.module.js';

let scene, camera, renderer, stars;
let starGeo;

function initBigBangEffect() {
    const bigBangContainer = document.getElementById('big-bang-effect');
    if (!bigBangContainer) return;

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 1000);
    camera.position.z = 1;
    camera.rotation.x = Math.PI / 2;

    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    bigBangContainer.appendChild(renderer.domElement);

    starGeo = new THREE.BufferGeometry();
    const positions = [];
    const velocities = [];
    const accelerations = [];

    for (let i = 0; i < 6000; i++) {
        positions.push(Math.random() * 600 - 300); // x
        positions.push(Math.random() * 600 - 300); // y
        positions.push(Math.random() * 600 - 300); // z

        velocities.push(0); // initial velocity x
        velocities.push(0); // initial velocity y
        velocities.push(0); // initial velocity z

        accelerations.push(0); // initial acceleration x
        accelerations.push(0); // initial acceleration y
        accelerations.push(0); // initial acceleration z
    }

    starGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    starGeo.setAttribute('velocity', new THREE.Float32BufferAttribute(velocities, 3));
    starGeo.setAttribute('acceleration', new THREE.Float32BufferAttribute(accelerations, 3));

    let sprite = new THREE.TextureLoader().load('https://threejs.org/examples/textures/sprites/disc.png');
    let starMaterial = new THREE.PointsMaterial({
        color: 0xaaaaaa,
        size: 0.7,
        map: sprite,
        transparent: true
    });

    stars = new THREE.Points(starGeo, starMaterial);
    scene.add(stars);

    window.addEventListener('resize', onWindowResize, false);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

function animateBigBangEffect() {
    const positions = starGeo.attributes.position.array;
    const velocities = starGeo.attributes.velocity.array;
    const accelerations = starGeo.attributes.acceleration.array;

    for (let i = 0; i < positions.length; i += 3) {
        // Apply initial outward acceleration if not already moving
        if (velocities[i] === 0 && velocities[i+1] === 0 && velocities[i+2] === 0) {
            const x = positions[i];
            const y = positions[i+1];
            const z = positions[i+2];

            const direction = new THREE.Vector3(x, y, z).normalize();
            const initialSpeed = 0.05 + Math.random() * 0.1; // Random initial speed
            accelerations[i] = direction.x * initialSpeed;
            accelerations[i+1] = direction.y * initialSpeed;
            accelerations[i+2] = direction.z * initialSpeed;
        }

        // Update velocities based on acceleration
        velocities[i] += accelerations[i];
        velocities[i+1] += accelerations[i+1];
        velocities[i+2] += accelerations[i+2];

        // Update positions based on velocity
        positions[i] += velocities[i];
        positions[i+1] += velocities[i+1];
        positions[i+2] += velocities[i+2];

        // Fade out particles that are too far
        if (Math.abs(positions[i]) > 500 || Math.abs(positions[i+1]) > 500 || Math.abs(positions[i+2]) > 500) {
            // Reset particle to center with new random position and zero velocity/acceleration
            positions[i] = Math.random() * 600 - 300;
            positions[i+1] = Math.random() * 600 - 300;
            positions[i+2] = Math.random() * 600 - 300;
            velocities[i] = 0;
            velocities[i+1] = 0;
            velocities[i+2] = 0;
            accelerations[i] = 0;
            accelerations[i+1] = 0;
            accelerations[i+2] = 0;
        }
    }

    starGeo.attributes.position.needsUpdate = true;
    starGeo.attributes.velocity.needsUpdate = true;
    starGeo.attributes.acceleration.needsUpdate = true;

    stars.rotation.y += 0.0005; // Slight rotation for more dynamic feel

    renderer.render(scene, camera);
    requestAnimationFrame(animateBigBangEffect);
}

export { initBigBangEffect, animateBigBangEffect };
