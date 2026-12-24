import assert from 'assert'
import Holidays from '../src/index.js'

describe('#CH-VS SRH plans', function () {
  for (const year of [2026, 2027]) {
    it(`does not include the Federal Fast in ${year}`, function () {
      const hd = new Holidays('CH', 'VS')
      hd.setLanguages('fr')
      const federalFast = hd.getHolidays(year).filter(holiday =>
        holiday.name.includes('Jeûne') || holiday.rule.includes('09-01')
      )
      assert.deepStrictEqual(federalFast, [])
    })
  }

  it('includes every weekday from the 2026 SRH plan', function () {
    const hd = new Holidays('CH', 'VS')
    const actual = hd.getHolidays(2026).map(holiday => holiday.date)
    const expected = [
      '2026-01-01 00:00:00',
      '2026-01-02 00:00:00',
      '2026-03-19 00:00:00',
      '2026-04-03 00:00:00',
      '2026-04-06 00:00:00',
      '2026-05-01 12:00:00',
      '2026-05-14 00:00:00',
      '2026-05-15 00:00:00',
      '2026-05-25 00:00:00',
      '2026-06-04 00:00:00',
      '2026-12-08 00:00:00',
      '2026-12-24 12:00:00',
      '2026-12-25 00:00:00',
      '2026-12-28 00:00:00',
      '2026-12-31 12:00:00'
    ]
    for (const date of expected) {
      assert.ok(actual.includes(date), `missing SRH day ${date}`)
    }
  })

  it('includes every weekday and half-day from the 2027 SRH plan', function () {
    const hd = new Holidays('CH', 'VS')
    const holidays = hd.getHolidays(2027)
    const actual = holidays.map(holiday => holiday.date)
    const expected = [
      '2027-01-01 00:00:00',
      '2027-03-19 00:00:00',
      '2027-03-26 00:00:00',
      '2027-03-29 00:00:00',
      '2027-05-06 00:00:00',
      '2027-05-07 00:00:00',
      '2027-05-17 00:00:00',
      '2027-05-27 00:00:00',
      '2027-05-28 00:00:00',
      '2027-11-01 00:00:00',
      '2027-12-08 00:00:00',
      '2027-12-24 00:00:00',
      '2027-12-24 12:00:00',
      '2027-12-27 00:00:00',
      '2027-12-31 00:00:00',
      '2027-12-31 12:00:00'
    ]
    for (const date of expected) {
      assert.ok(actual.includes(date), `missing SRH day ${date}`)
    }

    const halfDays = [
      ['2027-12-24 00:00:00', '2027-12-24T11:00:00.000Z'],
      ['2027-12-24 12:00:00', '2027-12-24T23:00:00.000Z'],
      ['2027-12-31 00:00:00', '2027-12-31T11:00:00.000Z'],
      ['2027-12-31 12:00:00', '2027-12-31T23:00:00.000Z']
    ]
    for (const [date, end] of halfDays) {
      const holiday = holidays.find(item => item.date === date)
      assert.strictEqual(holiday.end.toISOString(), end)
    }
  })
})
