import { mountSuspended } from '@nuxt/test-utils/runtime'
import { expect, it, vi } from 'vitest'
import AppHeader from '~/components/App/AppHeader.vue'

const account = { name: 'Test User', email: 'test@example.org', dashboard: '/', profile: '/profile' }

it('links the ASU logo to the application home page', async () => {
  const header = await mountSuspended(AppHeader)
  expect(header.get('a[aria-label="ASU home"]').attributes('href')).toBe('/')
  header.unmount()
})

it('opens the account menu, dismisses with Escape and emits sign out', async () => {
  const header = await mountSuspended(AppHeader, { props: { account, showHelp: true }, attachTo: document.body })
  const toggle = header.get('button[aria-label="Account menu"]')
  const menu = () => document.querySelector('[role="menu"]')
  try {
    await toggle.trigger('keydown', { key: 'Enter' })
    await vi.waitFor(() => expect(menu()?.textContent).toContain(account.email))
    expect(menu()?.querySelector('a[href="/profile"]')?.textContent).toContain('Edit profile')
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    await vi.waitFor(() => expect(toggle.attributes('aria-expanded')).toBe('false'))
    await toggle.trigger('keydown', { key: 'Enter' })
    await vi.waitFor(() => expect(menu()).toBeTruthy())
    const signOut = Array.from(menu()!.querySelectorAll<HTMLElement>('[role="menuitem"]')).find(el => el.textContent?.includes('Sign out'))
    signOut?.click()
    await vi.waitFor(() => expect(header.emitted('signOut')).toHaveLength(1))
  } finally {
    header.unmount()
  }
})

it('shows application controls in admin mode', async () => {
  const admin = { applicationId: '123', home: '/', search: '/search' }
  const header = await mountSuspended(AppHeader, { props: { account, admin, mode: 'In-person' } })
  expect(header.text()).toContain('123')
  expect(header.text()).not.toContain('Edit profile')
  expect(header.get('a[href="/search"]').text()).toBe('Search for another application')
  await header.get('button').trigger('click')
  expect(header.emitted('changeMode')).toHaveLength(1)
  header.unmount()
})
