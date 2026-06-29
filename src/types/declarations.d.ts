declare module 'next/dist/lib/metadata/types/metadata-interface.js' {
  export type ResolvingMetadata = any;
  export type ResolvingViewport = any;
}

declare module 'next' {
  export type Metadata = any;
}

declare module 'next/dynamic' {
  const dynamic: any;
  export default dynamic;
}
