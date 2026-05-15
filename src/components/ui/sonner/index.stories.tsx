import type { Meta, StoryObj } from '@storybook/react-vite'

"use client"

import { toast } from "sonner"

import {
  Example,
  ExampleWrapper,
} from "@/components/_stub"
import { Button } from "@/components/ui/button"

function SonnerExample() {
  return (
    <ExampleWrapper>
      <SonnerBasic />
      <SonnerWithDescription />
    </ExampleWrapper>
  )
}

function SonnerBasic() {
  return (
    <Example title="Basic" className="items-center justify-center">
      <Button
        onClick={() => toast("Event has been created")}
        variant="outline"
        className="w-fit"
      >
        Show Toast
      </Button>
    </Example>
  )
}

function SonnerWithDescription() {
  return (
    <Example title="With Description" className="items-center justify-center">
      <Button
        onClick={() =>
          toast("Event has been created", {
            description: "Monday, January 3rd at 6:00pm",
          })
        }
        variant="outline"
        className="w-fit"
      >
        Show Toast
      </Button>
    </Example>
  )
}


const meta = {
  title: 'UI/Sonner',
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <SonnerExample />,
};

export const Basic: Story = {
  render: () => <SonnerBasic />,
};

export const WithDescription: Story = {
  render: () => <SonnerWithDescription />,
};
