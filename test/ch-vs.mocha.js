import assert from 'assert'
import Holidays from '../src/index.js'

describe('#CH-VS Federal Fast', function () {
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
})
