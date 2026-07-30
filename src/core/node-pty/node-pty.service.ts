import { spawn } from '@northernman54/node-pty'
import { Injectable } from '@nestjs/common'

@Injectable()
export class NodePtyService {
  public spawn = spawn
}
