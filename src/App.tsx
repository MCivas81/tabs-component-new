import Tabs from './components/Tabs/Tabs'
import EmailsContent from './components/TabsContent/EmailsContent'
import DashboardContent from './components/TabsContent/DashboardContent'
import FilesContent from './components/TabsContent/FilesContent'
import MessagesContent from './components/TabsContent/MessagesContent'
import './App.scss'

function App () {
  return (
    <div className='App'>
      <h1>
        Tabs <span>Component</span>
      </h1>
      <Tabs defaultValue='dashboard' variant='pill'>
        <Tabs.List tabListLabel='Main Tabs'>
          <Tabs.Trigger value='dashboard' label='Dashboard' />
          <Tabs.Trigger value='emails' label='Emails' badge={{ label: '4' }} />
          <Tabs.Trigger
            value='files'
            label='Files'
            badge={{ label: '2', variant: 'positive' }}
          />
          <Tabs.Trigger
            value='messages'
            label='Messages'
            badge={{ label: 'Warning', variant: 'negative' }}
          />
        </Tabs.List>

        <Tabs.Panel value='dashboard'>
          <DashboardContent />
        </Tabs.Panel>
        <Tabs.Panel value='emails'>
          <EmailsContent />
        </Tabs.Panel>
        <Tabs.Panel value='files'>
          <FilesContent />
        </Tabs.Panel>
        <Tabs.Panel value='messages'>
          <MessagesContent />
        </Tabs.Panel>
      </Tabs>
    </div>
  )
}

export default App
