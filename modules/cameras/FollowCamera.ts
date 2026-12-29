import { dampValue } from './CameraSmoothing';

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

/** Smooth 3D follow camera state independent of rendering engine. */
export class FollowCamera {
  readonly position: Vec3 = { x: 0, y: 5, z: -10 };

  update(target: Vec3, offset: Vec3, lambda: number, dtSeconds: number): Vec3 {
    this.position.x = dampValue(this.position.x, target.x + offset.x, lambda, dtSeconds);
    this.position.y = dampValue(this.position.y, target.y + offset.y, lambda, dtSeconds);
    this.position.z = dampValue(this.position.z, target.z + offset.z, lambda, dtSeconds);
    return this.position;
  }

  snap(target: Vec3, offset: Vec3): void {
    this.position.x = target.x + offset.x;
    this.position.y = target.y + offset.y;
    this.position.z = target.z + offset.z;
  }
}
