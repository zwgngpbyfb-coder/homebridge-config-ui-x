import { Injectable } from '@nestjs/common'
import { spawn } from '@northernman54/node-pty'

@Injectable()
export class NodePtyService {
  public spawn = spawn
}
