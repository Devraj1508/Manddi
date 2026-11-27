import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";


import * as THREE from "three";

function ProductModel({ modelPath }) {
  const { scene } = useGLTF(modelPath);

  const box = new THREE.Box3().setFromObject(scene);
  const size = new THREE.Vector3();
  box.getSize(size);

  const maxDimension = Math.max(size.x, size.y, size.z);
  const scale = 2.5 / maxDimension;

  return (
    <primitive
      object={scene}
      scale={scale}
      position={[0, 0, 0]}
    />
  );
}


function Product3DViewer({ modelPath }) {
  return (
   <div style={{ width: "100%", height: "550px" }}>
      <Canvas camera={{ position: [0, 1, 5], fov: 45 }}>
        <ambientLight intensity={1} />
        <directionalLight position={[5, 5, 5]} intensity={2} />

        <ProductModel modelPath={modelPath} />

        <OrbitControls enableZoom enablePan={false} />
      </Canvas>
    </div>
  );
}

export default Product3DViewer;