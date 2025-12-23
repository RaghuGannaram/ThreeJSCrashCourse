import * as THREE from "three";
import * as dat from "dat.gui";

function drawShape() {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer();

    renderer.setSize(window.innerWidth, window.innerHeight);
    document.body.appendChild(renderer.domElement);

    const params = {
        radius: 1,
        length: 1,
        capSegments: 4,
        radialSegments: 8,
        color: 0x2fa1d6,
    };

    let geometry = new THREE.CapsuleGeometry(params.radius, params.length, params.capSegments, params.radialSegments);
    let material = new THREE.MeshBasicMaterial({ color: params.color, wireframe: true });
    let shape = new THREE.Mesh(geometry, material);

    scene.add(shape);

    const gui = new dat.GUI();

    const shapeFolder = gui.addFolder("shape props");
    shapeFolder.add(shape.scale, "x", 0.1, 3).name("scale-x");
    shapeFolder.add(shape.scale, "y", 0.1, 3).name("scale-y");
    shapeFolder.add(shape.scale, "z", 0.1, 3).name("scale-z");
    shapeFolder.add(params, "radius", 0, 10).name("radius").onChange(updateGeometry);
    shapeFolder.add(params, "length", 0, 10).name("length").onChange(updateGeometry);
    shapeFolder.add(params, "capSegments", 4, 40).name("capSegments").onChange(updateGeometry);
    shapeFolder.add(params, "radialSegments", 8, 80).name("radialSegments").onChange(updateGeometry);
    shapeFolder.add(params, "color").name("color").onChange(updateGeometry);

    function updateGeometry() {
        scene.remove(shape);
        geometry = new THREE.CapsuleGeometry(params.radius, params.length, params.capSegments, params.radialSegments);
        shape = new THREE.Mesh(geometry, material);
        scene.add(shape);
    }

    const cameraFolder = gui.addFolder("camera");
    cameraFolder.add(camera.position, "x", -10, 10).name("cam-pos x");
    cameraFolder.add(camera.position, "y", -10, 10).name("cam-pos y");
    cameraFolder.add(camera.position, "z", -10, 10).name("cam-pos z");

    shapeFolder.open();
    cameraFolder.open();

    camera.position.z = 5;

    const animate = function () {
        shape.rotation.y += 0.002;
        shape.rotation.z += 0.002;
        shape.rotation.x += 0.002;

        renderer.render(scene, camera);
    };

    renderer.setAnimationLoop(animate);
}

drawShape();
