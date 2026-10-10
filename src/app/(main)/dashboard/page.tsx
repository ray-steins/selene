import { Tab, TabProps } from '@/components/containers/tab/Tab';

export default function Dashboard() {
  const Test: TabProps = {
    test: {
      label: 'test',
      data: [
        {
          name: 'Account',
          component: <><h1>Account</h1></>
        },
        {
          name: 'Settings',
          component: <><h1>Settings</h1></>
        }
      ]
    }
  }

  return (
    <>
      <Tab data={Test} />
    </>
  )
}