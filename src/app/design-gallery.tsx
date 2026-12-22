// Development only (guarded in _layout). Metro inlines __DEV__, so a production build drops this
// require and the gallery's code never ships (e2e/design-gallery.spec.ts checks the export). An
// import would always be bundled, hence the require.
// eslint-disable-next-line @typescript-eslint/no-require-imports
export default __DEV__ ? require('@/features/design/gallery').default : () => null;
