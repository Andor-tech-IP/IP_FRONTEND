import { getColorProgressSection } from "../../../../lib/constants/color";
import { getIconProgressSection } from "../../../../lib/constants/icon";
import { progressData } from "../../../../static_data/progress_data";

export default function ProgressSection() {
  return (
    <div className="bg-card rounded-xl shadow-(--shadow-sm) border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className='text-foreground'>Progress Overview</h2>
          <p className="text-sm mt-1 text-foreground">Updated by your mentor</p>
        </div>
      </div>

      <div className="space-y-6">
        {progressData.map((item, ind) => (
          <div key={ind} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`p-2 ${getColorProgressSection(item.title)} bg-opacity-10 rounded-lg`}>
                  <div className={`${getColorProgressSection(item.title)}.replace('bg-', 'text-')}`}>
                    {getIconProgressSection(item.title)}
                  </div>
                </div>
                <span className="text-foreground">{item.title}</span>
              </div>
              <span className="text-foreground">{item.progress}%</span>
            </div>
            <div className="w-full bg-destructive-foreground rounded-full h-2">
              <div
                className={`${getColorProgressSection(item.title)} h-2 rounded-full transition-all duration-500`}
                style={{ width: `${item.progress}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}