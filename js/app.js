window.addEventListener('load', initScene); // Evento para iniciar la escena al cargar

// Array de posiciones base para los meteoritos en cada órbita
const meteors = [
    { x: 0, y: 0, z: -30 },
    { x: 0, y: 0, z: 30 },
    { x: 30, y: 0, z: 0 },
    { x: -30, y: 0, z: 0 },
    { x: 20, y: 0, z: 20 },
    { x: 20, y: 0, z: -20 },
    { x: -20, y: 0, z: -20 },
    { x: -20, y: 0, z: 20 }
];

// Variables para la puntuación y el total de meteoritos
let score = 0;
let totalMeteors = 0;

// Función para inicializar los meteoritos en todas las órbitas
function initScene() {
    const orbits = document.querySelectorAll('.orbit');
    totalMeteors = orbits.length * meteors.length;

    orbits.forEach((orbit, orbitIndex) => {
        meteors.forEach((pos, meteorIndex) => {
            const meteor = document.createElement('a-entity');
            const radius = +(Math.random() * 2.5 + 0.8).toFixed(2);
            const spinDur = 4000 + ((orbitIndex + meteorIndex) % 5) * 1200;

            meteor.setAttribute('geometry', {
                primitive: 'sphere',
                radius: radius,
                segmentsWidth: 16,
                segmentsHeight: 12
            });
            meteor.setAttribute('material', {
                shader: 'standard',
                src: '#meteor',
                roughness: 0.9,
                metalness: 0.05
            });
            meteor.setAttribute('class', 'meteor');
            meteor.setAttribute('animation__spin', {
                property: 'rotation',
                to: '360 360 0',
                loop: true,
                dur: spinDur,
                easing: 'linear'
            });

            meteor.object3D.position.set(pos.x, pos.y, pos.z);
            meteor.setAttribute('shootable', '');

            orbit.appendChild(meteor);
        });
    });
}

// Acelera progresivamente las órbitas al destruir meteoritos (con límite mínimo)
function acelerarOrbitas() {
    const orbits = document.querySelectorAll('.orbit');
    orbits.forEach((orbit) => {
        const anim = orbit.getAttribute('animation');
        if (!anim || !anim.dur) return;
        const nuevaDur = Math.max(8000, Math.round(anim.dur * 0.97));
        orbit.setAttribute('animation', Object.assign({}, anim, { dur: nuevaDur }));
    });
}

// Componente personalizado para eliminar meteoritos al disparar/mirar
AFRAME.registerComponent('shootable', {
    init: function () {
        this.el.addEventListener('click', () => {
            score++;
            const textEl = document.querySelector('[text]');

            if (this.el.parentNode) {
                this.el.parentNode.removeChild(this.el);
            }

            if (score >= totalMeteors) {
                textEl.setAttribute('value', `¡COMPLETADO! ${score}/${totalMeteors} FULMINADOS`);
            } else {
                textEl.setAttribute('value', `${score} METEORITOS FULMINADOS`);
                acelerarOrbitas();
            }
        });
    }
}); 