import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { frequency, categories, apiKey } = body

    if (!frequency) {
      return NextResponse.json(
        { error: 'Frequency is required' },
        { status: 400 }
      )
    }

    // Calculate next run times based on frequency
    const now = new Date()
    const schedule = []

    switch (frequency) {
      case 'daily':
        for (let i = 1; i <= 7; i++) {
          const date = new Date(now)
          date.setDate(date.getDate() + i)
          date.setHours(9, 0, 0, 0)
          schedule.push(date.toISOString())
        }
        break
      case 'twice-daily':
        for (let i = 1; i <= 7; i++) {
          const date1 = new Date(now)
          date1.setDate(date1.getDate() + i)
          date1.setHours(9, 0, 0, 0)
          schedule.push(date1.toISOString())

          const date2 = new Date(now)
          date2.setDate(date2.getDate() + i)
          date2.setHours(18, 0, 0, 0)
          schedule.push(date2.toISOString())
        }
        break
      case 'weekly':
        for (let i = 1; i <= 4; i++) {
          const date = new Date(now)
          date.setDate(date.getDate() + (i * 7))
          date.setHours(9, 0, 0, 0)
          schedule.push(date.toISOString())
        }
        break
    }

    const automation = {
      id: `automation-${Date.now()}`,
      frequency,
      categories: categories || ['tech', 'entertainment', 'lifestyle'],
      schedule,
      status: 'active',
      createdAt: new Date().toISOString(),
      nextRun: schedule[0],
    }

    return NextResponse.json({
      success: true,
      automation,
      message: `Automation scheduled successfully! Next video will be generated on ${new Date(schedule[0]).toLocaleDateString()}`
    })
  } catch (error) {
    console.error('Error scheduling automation:', error)
    return NextResponse.json(
      { error: 'Failed to schedule automation' },
      { status: 500 }
    )
  }
}
