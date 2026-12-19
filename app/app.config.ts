const sectionLayout = {
  slots: {
    root: 'uds-section bg-default text-default',
    container: 'py-12 sm:py-12 lg:py-24 gap-4 sm:gap-4 lg:gap-6'
  },
  variants: {
    orientation: {
      horizontal: {
        container: 'grid grid-cols-4 lg:grid-cols-12 *:col-span-full lg:*:col-span-6'
      }
    }
  }
}

export default defineAppConfig({
  ui: {
    container: { base: 'px-8 sm:px-8' },
    pageGrid: { base: 'gap-4 lg:gap-6' },
    pageHero: sectionLayout,
    pageSection: sectionLayout,
    colors: {
      primary: 'asu',
      neutral: 'uds'
    }
  }
})
