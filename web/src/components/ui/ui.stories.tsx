import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from './button'
import { Input } from './input'
import { Label } from './label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs'

const meta = { title: 'UI' } satisfies Meta
export default meta

export const Buttons: StoryObj = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3 p-6">
      <Button>Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button size="icon" aria-label="Save">
        ★
      </Button>
    </div>
  ),
}

export const TabBar: StoryObj = {
  render: () => (
    <div className="max-w-xl p-6">
      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="evidence">Evidence</TabsTrigger>
          <TabsTrigger value="people">People</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" />
        <TabsContent value="evidence" />
        <TabsContent value="people" />
      </Tabs>
    </div>
  ),
}

export const TextField: StoryObj = {
  render: () => (
    <div className="flex max-w-sm flex-col gap-2 p-6">
      <Label htmlFor="story-email">Email address</Label>
      <Input id="story-email" type="email" />
    </div>
  ),
}
