import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import * as THREE from 'three';

@Component({
  selector: 'app-hero-orb',
  standalone: true,
  template: `<canvas #canvas class="block h-full w-full"></canvas>`,
  host: { class: 'block' },
})
export class HeroOrbComponent implements AfterViewInit, OnDestroy {
  @ViewChild('canvas') private canvasRef!: ElementRef<HTMLCanvasElement>;

  private renderer?: THREE.WebGLRenderer;
  private scene?: THREE.Scene;
  private camera?: THREE.PerspectiveCamera;
  private group?: THREE.Group;
  private particles?: THREE.Points;
  private resizeObserver?: ResizeObserver;
  private frame = 0;
  private destroyed = false;

  private pointerX = 0;
  private pointerY = 0;
  private targetRotX = 0;
  private targetRotY = 0;

  private readonly onPointerMove = (event: PointerEvent) => {
    const canvas = this.canvasRef.nativeElement;
    const rect = canvas.getBoundingClientRect();
    this.pointerX = (event.clientX - rect.left) / rect.width - 0.5;
    this.pointerY = (event.clientY - rect.top) / rect.height - 0.5;
  };

  ngAfterViewInit(): void {
    const canvas = this.canvasRef.nativeElement;
    const host = canvas.parentElement as HTMLElement;

    const scene = new THREE.Scene();
    this.scene = scene;

    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 5.2);
    this.camera = camera;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer = renderer;

    const geometry = new THREE.IcosahedronGeometry(1.5, 1);
    const positions = geometry.attributes['position'];
    const colors = new Float32Array(positions.count * 3);
    const top = new THREE.Color('#B6FF2E');
    const bottom = new THREE.Color('#3BD8FF');
    for (let i = 0; i < positions.count; i++) {
      const y = positions.getY(i);
      const t = (y + 1.5) / 3;
      const c = bottom.clone().lerp(top, t);
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.68,
    });
    const crystal = new THREE.Mesh(geometry, material);

    const edges = new THREE.EdgesGeometry(geometry);
    const lineMaterial = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.3 });
    const wireframe = new THREE.LineSegments(edges, lineMaterial);

    const group = new THREE.Group();
    group.add(crystal, wireframe);
    scene.add(group);
    this.group = group;

    const particleCount = 90;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 2.4 + Math.random() * 1.6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      particlePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      particlePositions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMaterial = new THREE.PointsMaterial({ color: 0xb6ff2e, size: 0.028, transparent: true, opacity: 0.55 });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);
    this.particles = particles;

    canvas.addEventListener('pointermove', this.onPointerMove);

    this.resizeObserver = new ResizeObserver(() => this.handleResize(host));
    this.resizeObserver.observe(host);
    this.handleResize(host);

    const clock = new THREE.Clock();
    const tick = () => {
      if (this.destroyed) return;
      const elapsed = clock.getElapsedTime();

      this.targetRotX += (this.pointerY * 0.6 - this.targetRotX) * 0.04;
      this.targetRotY += (this.pointerX * 0.6 - this.targetRotY) * 0.04;

      group.rotation.y = elapsed * 0.18 + this.targetRotY;
      group.rotation.x = elapsed * 0.09 + this.targetRotX;
      particles.rotation.y = -elapsed * 0.05;

      renderer.render(scene, camera);
      this.frame = requestAnimationFrame(tick);
    };
    this.frame = requestAnimationFrame(tick);
  }

  private handleResize(host: HTMLElement): void {
    if (!this.renderer || !this.camera) return;
    const width = host.clientWidth || 1;
    const height = host.clientHeight || 1;
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    cancelAnimationFrame(this.frame);
    this.resizeObserver?.disconnect();
    this.canvasRef?.nativeElement.removeEventListener('pointermove', this.onPointerMove);

    this.group?.traverse((obj) => {
      if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments) {
        obj.geometry.dispose();
        const material = obj.material;
        if (Array.isArray(material)) material.forEach((m) => m.dispose());
        else material.dispose();
      }
    });
    this.particles?.geometry.dispose();
    (this.particles?.material as THREE.Material | undefined)?.dispose();
    this.renderer?.dispose();
  }
}
