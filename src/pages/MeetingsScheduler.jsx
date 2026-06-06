export default function MeetingsScheduler() {
  const handleConnect = (provider) => {
    alert(`${provider} integration coming soon!`);
  };

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">📅 Meetings Scheduler</h1>
      <p className="text-gray-500 mb-8">Connect your calendar to sync meetings</p>

      <div className="space-y-4 mb-8">
        {/* Google Meet */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-2xl flex-shrink-0">🔵</div>
          <div className="flex-1">
            <p className="font-semibold text-gray-900">Google Meet</p>
            <p className="text-sm text-gray-500">Sync Google Calendar meetings</p>
          </div>
          <button
            onClick={() => handleConnect('Google Meet')}
            className="bg-primary text-white px-5 py-2 rounded-xl text-sm font-semibold hover:bg-primary-dark transition-colors"
          >
            Connect
          </button>
        </div>

        {/* Outlook */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-2xl flex-shrink-0">🟦</div>
          <div className="flex-1">
            <p className="font-semibold text-gray-900">Outlook Calendar</p>
            <p className="text-sm text-gray-500">Sync Microsoft Outlook meetings</p>
          </div>
          <button
            onClick={() => handleConnect('Outlook')}
            className="bg-primary text-white px-5 py-2 rounded-xl text-sm font-semibold hover:bg-primary-dark transition-colors"
          >
            Connect
          </button>
        </div>
      </div>

      <div className="bg-gray-50 rounded-2xl p-4 border border-gray-200">
        <p className="text-sm text-gray-600 text-center">
          🔒 Your calendar data is secure and only used to sync your meetings.
        </p>
      </div>
    </div>
  );
}
