import {
  BufferGeometry,
  Float32BufferAttribute,
  Mesh,
  OrthographicCamera,
  Scene,
  ShaderMaterial,
  Vector3,
  WebGLRenderer,
} from "three";

const tau = Math.PI * 2;
// Sweep a flattened, rounded cross-section around a figure eight. The
// cosine depth offset separates the two strands at the crossing.
function ribbonGeometry() {
  const positions: number[] = [],
    indices: number[] = [];
  const segments = 192,
    sides = 24;
  for (let i = 0; i < segments; i++) {
    const t = (tau * i) / segments;
    const center = new Vector3(
      1.7 * Math.sin(t),
      0.71 * Math.sin(2 * t),
      0.38 * Math.cos(t),
    );
    const tangent = new Vector3(
      1.7 * Math.cos(t),
      1.42 * Math.cos(2 * t),
      -0.38 * Math.sin(t),
    ).normalize();
    const across = new Vector3(-tangent.y, tangent.x, 0)
      .normalize()
      .applyAxisAngle(tangent, 0.86 * Math.sin(t * 2 + 0.55));
    const normal = tangent.clone().cross(across);
    for (let j = 0; j < sides; j++) {
      const a = (tau * j) / sides;
      const point = center
        .clone()
        .addScaledVector(across, 0.209 * Math.cos(a))
        .addScaledVector(normal, 0.079 * Math.sin(a));
      positions.push(point.x, point.y, point.z);
      const next = (i + 1) % segments,
        k = (j + 1) % sides;
      const p = i * sides + j,
        q = i * sides + k,
        r = next * sides + j,
        s = next * sides + k;
      indices.push(p, q, r, r, q, s);
    }
  }
  const geo = new BufferGeometry();
  geo.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export function mountRibbon(host: HTMLElement, motion: MediaQueryList) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return () => {};
  const renderer = new WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: true,
  });
  const camera = new OrthographicCamera(-2.07, 2.07, 1.2075, -1.2075, 0.1, 20);
  camera.position.z = 5;
  const scene = new Scene();
  const geo = ribbonGeometry();
  // Analytic studio lights keep the lacquer highlights moving without an HDR texture.
  const material = new ShaderMaterial({
    vertexShader: `
 varying vec3 N; varying vec3 P;
 void main(){
 N=normalMatrix*normal;
 P=position;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,
    fragmentShader: `
 varying vec3 N; varying vec3 P;
 void main(){
 vec3 n=normalize(N);
 vec3 r=reflect(vec3(0.,0.,-1.),n);
 float light=clamp(.52+.45*n.y-.22*n.x+.12*P.y,0.,1.);
 vec3 wine=mix(vec3(.035,.001,.008),vec3(.49,.013,.062),light*light);
 float strip=exp(-75.*pow(abs(r.y+.28*r.x-.53),2.));
 float rim=pow(1.-abs(n.z),3.);
 float sheen=pow(max(0.,dot(r,normalize(vec3(-.6,.6,.55)))),18.);
 wine+=vec3(1.,.57,.66)*(.2*strip+.52*sheen+.23*rim);
 wine+=vec3(.17,.016,.039)*exp(-48.*pow(abs(r.y+.72),2.));
 wine*=1.-.68*exp(-2.5*dot(P.xy,P.xy))*step(P.z,0.);
 gl_FragColor=vec4(wine,1.);
 #include <colorspace_fragment>
 }`,
  });
  const mesh = new Mesh(geo, material);
  scene.add(mesh);
  host.append(canvas);
  let visible = false,
    frame = 0;
  function paint() {
    const phase =
      (Number(host.getAnimations()[0]?.currentTime ?? 0) % 6000) / 6000;
    const a = motion.matches ? 0 : tau * phase;
    mesh.rotation.set(
      0.09 + 0.22 * Math.sin(a),
      0.38 * Math.sin(a + 0.35),
      0.052 * Math.sin(a * 2),
    );
    renderer.render(scene, camera);
  }
  function animate() {
    paint();
    frame = requestAnimationFrame(animate);
  }
  function sync() {
    cancelAnimationFrame(frame);
    if (visible && !document.hidden) {
      paint();
      if (!motion.matches) frame = requestAnimationFrame(animate);
    }
  }
  const resize = new ResizeObserver(() => {
    const w = Math.round(host.clientWidth * Math.min(devicePixelRatio, 2));
    renderer.setSize(w, Math.round((w * 7) / 12), false);
    sync();
  });
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  resize.observe(host);
  observer.observe(host);
  motion.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    resize.disconnect();
    motion.removeEventListener("change", sync);
    document.removeEventListener("visibilitychange", sync);
    canvas.remove();
    geo.dispose();
    material.dispose();
    renderer.dispose();
  };
}
