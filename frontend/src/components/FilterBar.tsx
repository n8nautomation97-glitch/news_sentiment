import { useState, useRef, useEffect } from 'react'

// Indian States and Union Territories
const INDIA_STATES = [
  // States (28)
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  // Union Territories (8)
  'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu',
  'Lakshadweep', 'Delhi', 'Puducherry', 'Ladakh', 'Jammu and Kashmir'
]

const SORTED_STATES = INDIA_STATES.sort()

interface FilterBarProps {
  selectedStates: string[]
  onStatesChange: (states: string[]) => void
  sentimentFilter: string
  onSentimentChange: (sentiment: string) => void
}

export default function FilterBar({
  selectedStates,
  onStatesChange,
  sentimentFilter,
  onSentimentChange,
}: FilterBarProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const toggleState = (state: string) => {
    onStatesChange(
      selectedStates.includes(state)
        ? selectedStates.filter((s: string) => s !== state)
        : [...selectedStates, state]
    )
  }

  const selectAllStates = () => {
    onStatesChange(SORTED_STATES)
  }

  const clearStates = () => {
    onStatesChange([])
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow dark:shadow-gray-900 p-4 border border-gray-200 dark:border-gray-700 mb-6">
      <div className="space-y-4">
        {/* State Filter */}
        <div>
          <label className="block text-sm font-semibold mb-2">Filter by Indian States</label>
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="w-full px-4 py-2 text-left bg-gray-100 dark:bg-gray-700 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-600 transition flex justify-between items-center"
            >
              <span>
                {selectedStates.length === 0
                  ? 'All States (India News)'
                  : `${selectedStates.length} states selected`}
              </span>
              <span className="text-xs">▼</span>
            </button>

            {isDropdownOpen && (
              <div className="absolute z-10 w-full mt-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg shadow-lg max-h-64 overflow-y-auto">
                <div className="sticky top-0 bg-white dark:bg-gray-700 p-2 border-b border-gray-200 dark:border-gray-600 flex gap-2">
                  <button
                    onClick={selectAllStates}
                    className="flex-1 px-2 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600 transition"
                  >
                    Select All
                  </button>
                  <button
                    onClick={clearStates}
                    className="flex-1 px-2 py-1 text-xs bg-gray-400 text-white rounded hover:bg-gray-500 transition"
                  >
                    Clear
                  </button>
                </div>

                <div className="p-2 space-y-1">
                  {SORTED_STATES.map((state) => (
                    <label
                      key={state}
                      className="flex items-center gap-2 px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-600 rounded cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selectedStates.includes(state)}
                        onChange={() => toggleState(state)}
                        className="w-4 h-4 rounded"
                      />
                      <span className="text-sm">{state}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sentiment Filter */}
        <div>
          <label className="block text-sm font-semibold mb-2">Filter by Sentiment</label>
          <div className="flex flex-wrap gap-2">
            {[
              { value: 'all', label: 'All', color: 'bg-gray-400 hover:bg-gray-500' },
              { value: 'positive', label: 'Positive', color: 'bg-green-500 hover:bg-green-600' },
              { value: 'neutral', label: 'Neutral', color: 'bg-yellow-500 hover:bg-yellow-600' },
              { value: 'negative', label: 'Negative', color: 'bg-red-500 hover:bg-red-600' },
            ].map(({ value, label, color }) => (
              <button
                key={value}
                onClick={() => onSentimentChange(value)}
                className={`px-4 py-2 rounded-full text-white font-semibold transition ${
                  sentimentFilter === value ? color + ' ring-2 ring-offset-2 dark:ring-offset-gray-800' : 'bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
