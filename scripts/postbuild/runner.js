function runPipeline(steps, ctx) {
  for (const step of steps) {
    if (!step || typeof step.name !== 'string' || !step.kind) {
      throw new Error('postbuild: invalid step in registry');
    }
    ctx.log(`\n▶ ${step.name}`);

    if (step.kind === 'file') {
      const matches = step.match || ((rel) => rel.endsWith('.html'));
      for (const relPath of ctx.site.listFiles()) {
        if (!matches(relPath)) continue;
        const before = ctx.site.read(relPath);
        const after = step.apply(before, { ...ctx, relPath });
        if (typeof after === 'string' && after !== before) {
          ctx.site.write(relPath, after);
        }
      }
    } else if (step.kind === 'site' || step.kind === 'step') {
      step.run(ctx);
    } else {
      throw new Error(`postbuild: unknown step kind "${step.kind}"`);
    }
  }
}

module.exports = { runPipeline };
