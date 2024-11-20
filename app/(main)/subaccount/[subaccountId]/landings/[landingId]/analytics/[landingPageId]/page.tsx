import Title from '@/components/ui/Title'
import { Card } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

const Analytics = async () => {
  return (
    <div className='flex-1 space-y-4 p-8 pt-6'>
      <div className='flex items-center justify-between space-y-2'>
        <Title tag='h2' text='Analytics' />
      </div>
      <Tabs defaultValue='overview' className='space-y-4'>
        <TabsList>
          <TabsTrigger value='overview'>Overview</TabsTrigger>
          <TabsTrigger value='visitors'>Visitors</TabsTrigger>
          <TabsTrigger value='conversions'>Conversions</TabsTrigger>
          <TabsTrigger value='behavior'>Behavior</TabsTrigger>
        </TabsList>
        <TabsContent value='overview' className='space-y-4'>
          <div className='md:grid-cols-2 lg:grid-cols-4 grid gap-4'>
            <Card className='p-6'>
              <h3 className='text-sm font-medium'>Total Visitors</h3>
              <div className='mt-2 text-2xl font-bold'>0</div>
            </Card>
            <Card className='p-6'>
              <h3 className='text-sm font-medium'>Conversion Rate</h3>
              <div className='mt-2 text-2xl font-bold'>0%</div>
            </Card>
            <Card className='p-6'>
              <h3 className='text-sm font-medium'>Avg. Time on Page</h3>
              <div className='mt-2 text-2xl font-bold'>0m</div>
            </Card>
            <Card className='p-6'>
              <h3 className='text-sm font-medium'>Bounce Rate</h3>
              <div className='mt-2 text-2xl font-bold'>0%</div>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default Analytics
