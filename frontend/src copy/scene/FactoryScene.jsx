import * as THREE from 'three'
import { ZONES, ZONE_BOUNDS } from '../data/machineData'

const FW = 90
const FD = 80
const WH = 12

function ZonePanel({ x, z, w, d, zone }) {
  const cfg = ZONES[zone]
  return (
    <mesh rotation={[-Math.PI/2,0,0]} position={[x, 0.008, z]}>
      <planeGeometry args={[w, d]} />
      <meshStandardMaterial color={cfg.color} transparent opacity={0.07} roughness={1} depthWrite={false}/>
    </mesh>
  )
}

function Lane({ x1,z1,x2,z2, w=0.25 }) {
  const dx=x2-x1, dz=z2-z1
  const len=Math.sqrt(dx*dx+dz*dz)
  const angle=Math.atan2(dx,dz)
  return (
    <mesh position={[(x1+x2)/2, 0.016, (z1+z2)/2]} rotation={[0,angle,0]}>
      <boxGeometry args={[w,0.01,len]} />
      <meshStandardMaterial color="#f5c200" roughness={0.4} emissive="#e6b800" emissiveIntensity={0.3}/>
    </mesh>
  )
}

function Zebra({ x, z, count=5, vert=false }) {
  return (
    <group>
      {Array.from({length:count}, (_,i) => {
        const off = (i - Math.floor(count/2)) * 0.6
        return (
          <mesh key={i} position={vert ? [x+off, 0.012, z] : [x, 0.012, z+off]} rotation={[-Math.PI/2,0,0]}>
            <planeGeometry args={vert ? [0.28, 1.6] : [1.6, 0.28]} />
            <meshStandardMaterial color="#ffffff" roughness={0.9} transparent opacity={0.6} depthWrite={false}/>
          </mesh>
        )
      })}
    </group>
  )
}

function Window({ position, rotation, w=6, h=2.4 }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh><boxGeometry args={[w+0.3,h+0.3,0.1]}/><meshStandardMaterial color="#b8c4cc" roughness={0.5}/></mesh>
      <mesh position={[0,0,0.05]}>
        <planeGeometry args={[w,h]}/>
        <meshStandardMaterial color="#c8e8f8" emissive="#a8d4f0" emissiveIntensity={1.2} transparent opacity={0.85} side={THREE.DoubleSide}/>
      </mesh>
      <mesh position={[0,0,0.08]}><boxGeometry args={[w,0.06,0.04]}/><meshStandardMaterial color="#8898aa"/></mesh>
      <mesh position={[0,0,0.08]}><boxGeometry args={[0.06,h,0.04]}/><meshStandardMaterial color="#8898aa"/></mesh>
    </group>
  )
}

function Door({ position, rotation }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh><boxGeometry args={[5.5,7,0.15]}/><meshStandardMaterial color="#9aa8b5" roughness={0.6} metalness={0.4}/></mesh>
      {Array.from({length:12},(_,i)=>(
        <mesh key={i} position={[0,-3+i*0.55,0.09]}>
          <boxGeometry args={[5.45,0.04,0.03]}/><meshStandardMaterial color="#6a7a88" roughness={0.7}/>
        </mesh>
      ))}
    </group>
  )
}

function PartitionWall({ x1,z1,x2,z2, h=5 }) {
  const dx=x2-x1, dz=z2-z1
  const len=Math.sqrt(dx*dx+dz*dz)
  const angle=Math.atan2(dx,dz)
  return (
    <group position={[(x1+x2)/2, h/2, (z1+z2)/2]} rotation={[0,angle,0]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[len, h, 0.22]}/>
        <meshStandardMaterial color="#d0d8e0" roughness={0.85}/>
      </mesh>
      <mesh position={[0,h/2+0.05,0]}>
        <boxGeometry args={[len,0.12,0.3]}/><meshStandardMaterial color="#b0bcc8" roughness={0.6} metalness={0.2}/>
      </mesh>
    </group>
  )
}

function Column({ x, z }) {
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0,WH/2,0]} castShadow>
        <boxGeometry args={[0.7,WH,0.7]}/>
        <meshStandardMaterial color="#c8d0da" roughness={0.7} metalness={0.1}/>
      </mesh>
      <mesh position={[0,0.08,0]}>
        <boxGeometry args={[1.0,0.16,1.0]}/><meshStandardMaterial color="#b0bcc8" roughness={0.6}/>
      </mesh>
      <mesh position={[0,WH,0]}>
        <boxGeometry args={[1.0,0.2,1.0]}/><meshStandardMaterial color="#b0bcc8" roughness={0.6}/>
      </mesh>
    </group>
  )
}

function LightFixture({ x, z }) {
  return (
    <group position={[x, WH-0.15, z]}>
      <mesh>
        <boxGeometry args={[3.5,0.1,0.6]}/><meshStandardMaterial color="#f8f8f0" emissive="#fffff8" emissiveIntensity={0.4}/>
      </mesh>
      <mesh position={[0,-0.08,0]}>
        <boxGeometry args={[3.4,0.04,0.5]}/><meshStandardMaterial color="#fffff0" emissive="#ffffff" emissiveIntensity={1.8} roughness={0.1}/>
      </mesh>
    </group>
  )
}

function Bollard({ position }) {
  return (
    <group position={position}>
      <mesh position={[0,0.5,0]}><cylinderGeometry args={[0.1,0.12,1,10]}/><meshStandardMaterial color="#1e293b" roughness={0.5} metalness={0.4}/></mesh>
      <mesh position={[0,0.55,0]}><cylinderGeometry args={[0.11,0.11,0.2,10]}/><meshStandardMaterial color="#f5c200" roughness={0.4}/></mesh>
      <mesh position={[0,0.75,0]}><cylinderGeometry args={[0.11,0.11,0.12,10]}/><meshStandardMaterial color="#f5c200" roughness={0.4}/></mesh>
    </group>
  )
}

function GantryCrane({ x, z, span=22 }) {
  return (
    <group position={[x, WH-1.5, z]}>
      <mesh>
        <boxGeometry args={[span,0.3,0.4]}/><meshStandardMaterial color="#4a6080" roughness={0.4} metalness={0.6}/>
      </mesh>
      {[-span/2, span/2].map((ox,i) => (
        <group key={i} position={[ox,0,0]}>
          <mesh position={[0,-2.5,0]}><boxGeometry args={[0.25,5,0.25]}/><meshStandardMaterial color="#3a5070" roughness={0.5} metalness={0.6}/></mesh>
        </group>
      ))}
      <mesh position={[2,-0.5,0]}><boxGeometry args={[1.2,0.8,0.8]}/><meshStandardMaterial color="#1e3a5f" roughness={0.5} metalness={0.5}/></mesh>
      <mesh position={[2,-1.1,0]}><cylinderGeometry args={[0.06,0.06,0.5,8]}/><meshStandardMaterial color="#334155" roughness={0.4}/></mesh>
      <mesh position={[2,-1.5,0]}><boxGeometry args={[0.3,0.2,0.15]}/><meshStandardMaterial color="#f59e0b" roughness={0.4}/></mesh>
    </group>
  )
}

export default function FactoryScene() {
  return (
    <group>
      <ambientLight intensity={2.8} color="#f0f4ff" />
      <directionalLight position={[20,40,20]} intensity={3.5} castShadow
        shadow-mapSize={[4096,4096]}
        shadow-camera-left={-70} shadow-camera-right={70}
        shadow-camera-top={70} shadow-camera-bottom={-70}
        shadow-camera-far={200} color="#fff8f0"
      />
      <directionalLight position={[-30,25,-20]} intensity={1.5} color="#e8efff"/>
      <directionalLight position={[0,20,30]} intensity={0.8} color="#fff0e8"/>
      {[-30,-15,0,15,30].map(x => [-24,-8,8,22].map(z => (
        <pointLight key={`${x}${z}`} position={[x,WH-1,z]} intensity={0.6} color="#fff8f0" distance={30} decay={2}/>
      )))}

      {/* Floor */}
      <mesh rotation={[-Math.PI/2,0,0]} position={[0,0,0]} receiveShadow>
        <planeGeometry args={[FW,FD]}/><meshStandardMaterial color="#f0f2f5" roughness={0.4} metalness={0.05}/>
      </mesh>
      <mesh rotation={[-Math.PI/2,0,0]} position={[0,0.003,0]}>
        <planeGeometry args={[FW,FD]}/><meshStandardMaterial color="#ffffff" roughness={0.1} transparent opacity={0.15} depthWrite={false}/>
      </mesh>
      {Array.from({length:9},(_,xi) => Array.from({length:8},(_,zi) => (
        <mesh key={`t${xi}${zi}`} rotation={[-Math.PI/2,0,0]} position={[-36+xi*9, 0.002, -32+zi*9]}>
          <planeGeometry args={[8.8,8.8]}/>
          <meshStandardMaterial color={((xi+zi)%2===0)?'#f4f6f8':'#eceef2'} roughness={0.5} transparent opacity={0.5} depthWrite={false}/>
        </mesh>
      )))}

      {/* Zone highlights */}
      {ZONE_BOUNDS.map(b => <ZonePanel key={b.zone} x={b.x} z={b.z} w={b.w} d={b.d} zone={b.zone}/>)}

      {/* Walls */}
      <mesh position={[0,WH/2,-FD/2]} receiveShadow castShadow>
        <boxGeometry args={[FW,WH,0.5]}/><meshStandardMaterial color="#dde4ec" roughness={0.85}/>
      </mesh>
      <mesh position={[0,WH/2,FD/2]}>
        <boxGeometry args={[FW,WH,0.5]}/><meshStandardMaterial color="#dde4ec" roughness={0.85}/>
      </mesh>
      <mesh position={[-FW/2,WH/2,0]}>
        <boxGeometry args={[0.5,WH,FD]}/><meshStandardMaterial color="#d5dce6" roughness={0.85}/>
      </mesh>
      <mesh position={[FW/2,WH/2,0]}>
        <boxGeometry args={[0.5,WH,FD]}/><meshStandardMaterial color="#d5dce6" roughness={0.85}/>
      </mesh>
      {[
        {pos:[0,0.2,-FD/2+0.3], size:[FW,0.4,0.12]},
        {pos:[0,0.2, FD/2-0.3], size:[FW,0.4,0.12]},
        {pos:[-FW/2+0.3,0.2,0], size:[0.12,0.4,FD]},
        {pos:[ FW/2-0.3,0.2,0], size:[0.12,0.4,FD]},
      ].map((s,i) => (
        <mesh key={i} position={s.pos}><boxGeometry args={s.size}/><meshStandardMaterial color="#6a7a8a" roughness={0.7}/></mesh>
      ))}

      {/* Columns */}
      {[-36,-12,12,36].map(x => [-30,-10,10,30].map(z => <Column key={`${x}${z}`} x={x} z={z}/>))}

      {/* Windows */}
      {[-36,-24,-12,0,12,24,36].map((x,i) => <Window key={i} position={[x,8.5,-FD/2+0.3]} rotation={[0,0,0]} w={6} h={2.2}/>)}
      {[-20,-4,12,28].map((z,i) => <Window key={i} position={[-FW/2+0.3,7.5,z]} rotation={[0,Math.PI/2,0]} w={5} h={2.2}/>)}
      {[-20,-4,12,28].map((z,i) => <Window key={i} position={[ FW/2-0.3,7.5,z]} rotation={[0,-Math.PI/2,0]} w={5} h={2.2}/>)}

      {/* Doors */}
      <Door position={[-20,3.8,-FD/2+0.28]} rotation={[0,0,0]}/>
      <Door position={[ 20,3.8,-FD/2+0.28]} rotation={[0,0,0]}/>
      <Door position={[-FW/2+0.28,3.8,10]}  rotation={[0,Math.PI/2,0]}/>
      <Door position={[ FW/2-0.28,3.8,10]}  rotation={[0,-Math.PI/2,0]}/>

      {/* Partition walls */}
      <PartitionWall x1={-8} z1={-35} x2={-8} z2={-16} h={5}/>
      <PartitionWall x1={-8} z1={-16} x2={16} z2={-16} h={5}/>
      <PartitionWall x1={16} z1={-16} x2={16} z2={-35} h={5}/>
      <PartitionWall x1={-14} z1={-35} x2={-14} z2={ 12} h={4.5}/>
      <PartitionWall x1={-14} z1={  8} x2={ 46} z2={  8} h={4}/>

      {/* Gantry cranes */}
      <GantryCrane x={28} z={-10} span={20}/>
      <GantryCrane x={ 0} z={ 15} span={24}/>

      {/* Overhead lights */}
      {[-30,-15,0,15,30].map(x => [-24,-8,8,22].map(z => <LightFixture key={`lf${x}${z}`} x={x} z={z}/>))}

      {/* Yellow lanes */}
      <Lane x1={-42} z1={-36} x2={42} z2={-36}/>
      <Lane x1={-42} z1={ 36} x2={42} z2={ 36}/>
      <Lane x1={-42} z1={-36} x2={-42} z2={36}/>
      <Lane x1={ 42} z1={-36} x2={ 42} z2={36}/>
      <Lane x1={-42} z1={-24} x2={42} z2={-24}/>
      <Lane x1={-42} z1={  8} x2={42} z2={  8}/>
      <Lane x1={-42} z1={ 24} x2={42} z2={ 24}/>
      {[-14, 0, 16].map((x,i) => <Lane key={i} x1={x} z1={-36} x2={x} z2={36} w={0.2}/>)}

      {/* Zone entrance markers */}
      <mesh rotation={[-Math.PI/2,0,0]} position={[-21,-0.001,8]}>
        <planeGeometry args={[3,1.2]}/><meshStandardMaterial color="#f5c200" roughness={0.5} transparent opacity={0.85} depthWrite={false}/>
      </mesh>
      <mesh rotation={[-Math.PI/2,0,0]} position={[-21,-0.001,-24]}>
        <planeGeometry args={[3,1.2]}/><meshStandardMaterial color="#f5c200" roughness={0.5} transparent opacity={0.85} depthWrite={false}/>
      </mesh>

      {/* Zebra crossings */}
      <Zebra x={-38} z={-6}  count={5} vert/>
      <Zebra x={-38} z={ 12} count={5} vert/>
      <Zebra x={ 38} z={-6}  count={5} vert/>
      <Zebra x={ 38} z={ 12} count={5} vert/>
      <Zebra x={-5}  z={-36} count={5} vert={false}/>
      <Zebra x={ 12} z={-36} count={5} vert={false}/>

      {/* Bollards */}
      {[[-42,-24],[-42,8],[-42,24],[42,-24],[42,8],[42,24],[-14,-36],[0,-36],[16,-36],[-14,36],[0,36],[16,36],[-14,-24],[16,-24],[-14,8],[16,8]].map(([x,z],i) => <Bollard key={i} position={[x,0,z]}/>)}
    </group>
  )
}