import { HarnessLoader } from '@angular/cdk/testing';
import { MatSnackBarHarness } from '@angular/material/snack-bar/testing';

/**
 * The snackbar shown by `Notifier`, once it is on screen.
 *
 * `Notifier` loads the snackbar with a dynamic `import()` on its first message, and Angular
 * does not wait for that import when it becomes stable: right after an action the snackbar
 * may not exist yet, more often on a slow CI runner. Pages do not await their messages, so
 * their tests wait here instead of looking only once.
 */
export async function snackBarHarness(
  loader: HarnessLoader,
  timeoutMs = 2000,
): Promise<MatSnackBarHarness> {
  const deadline = Date.now() + timeoutMs;
  for (;;) {
    const snackBar = await loader.getHarnessOrNull(MatSnackBarHarness);
    if (snackBar) {
      return snackBar;
    }
    if (Date.now() > deadline) {
      throw new Error(`No snackbar after ${timeoutMs} ms`);
    }
    await new Promise((resolve) => setTimeout(resolve, 10));
  }
}
