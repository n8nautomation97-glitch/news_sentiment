interface ErrorProps {
  message?: string
}

export default function Error({ message = 'An error occurred' }: ErrorProps) {
  return (
    <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 text-red-800 dark:text-red-200">
      <h3 className="font-semibold mb-2">Error</h3>
      <p>{message}</p>
    </div>
  )
}
