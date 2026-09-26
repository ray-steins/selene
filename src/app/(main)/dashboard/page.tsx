import { Tab, TabProps } from '@/components/containers/Tab/Tab';

export default function Dashboard() {
  const Test: TabProps = {
    test: {
      label: 'test',
      data: [
        {
          name: 'Account',
          component: <><h1>Test</h1></>
        },
        {
          name: 'Settings',
          component: <><h1>Lol</h1></>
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