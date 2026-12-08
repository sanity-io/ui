import {run} from 'jscodeshift/src/Runner.js'

import {BaseCommand} from '../../baseCommand'
import {getTransformPath} from '../../utils/getTransformPath'

/** @public */
export default class Toast extends BaseCommand<typeof Toast> {
  static override description = 'Transform ToastProvider, useToast, and Toast'

  public async run(): Promise<void> {
    const {flags} = await this.parse(Toast)
    const {paths, ...restFlags} = flags
    const transformPath = getTransformPath(this.config.root, 'latest', 'toast')

    await run(transformPath, paths, {
      babel: true,
      parser: 'tsx',
      ...restFlags,
    })
  }
}
