export function getResourcePaths(paths: Record<string, unknown>): string[] {
  return [
    ...new Set(
      Object.keys(paths).filter((path) =>
        new RegExp("^[^{}]+/{[^{}]+}/?$").test(path),
      ),
    ),
  ];
}
