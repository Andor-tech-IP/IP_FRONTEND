import { MessageSquare } from 'lucide-react';
import { feedbackData } from '../../../../static_data/feedback_data';
import { getBorderColorFeedbackSection } from '../../../../lib/constants/color';
import { getIconFeedbackSection } from '../../../../lib/constants/icon';

export function FeedbackSection() {

  return (
    <div className="bg-card rounded-xl shadow-(--shadow-sm) border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-foreground" />
          <h2 className='text-accent-foreground'>Feedbacks</h2>
        </div>
        <span className="text-sm text-muted-foreground">{feedbackData.length} messages</span>
      </div>

      <div className="space-y-4 overflow-y-auto max-h-screen px-2">
        {feedbackData.map((feedback, ind) => (
          <div
            key={ind}
            className={`p-4 rounded-xl border-l-4 ${getBorderColorFeedbackSection(feedback.type)}`}
          >
            <div className="flex items-start gap-3">
              <div className="mt-1">
                {getIconFeedbackSection(feedback.type)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-sm text-foreground">{feedback.category}</span>
                  <span className="text-xs text-muted-foreground">
                    {new Date(feedback.date).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-foreground">{feedback.message}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}