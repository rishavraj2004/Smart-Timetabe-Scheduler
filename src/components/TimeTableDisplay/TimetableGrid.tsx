import React from "react";
import { Clock, MapPin, User, BookOpen } from "lucide-react";
import {
  OptimizationResult,
  ClassroomData,
  BatchData,
  SubjectData,
  FacultyData,
} from "../../types";

interface TimetableGridProps {
  result: OptimizationResult;
  classrooms: ClassroomData[];
  batches: BatchData[];
  subjects: SubjectData[];
  faculties: FacultyData[];
}

export const TimetableGrid: React.FC<TimetableGridProps> = ({
  result,
  classrooms,
  batches,
  subjects,
  faculties,
}) => {
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const timeSlots = [
    "9:00-10:00",
    "10:00-11:00",
    "11:30-12:30",
    "12:30-13:30",
    "14:30-15:30",
    "15:30-16:30",
  ];

  const getSlotInfo = (day: string, timeSlot: string, batchId: string) => {
    return result.timetable.find(
      (slot) =>
        slot.day === day &&
        slot.timeSlot === timeSlot &&
        slot.batchId === batchId
    );
  };

  const getEntityName = (entities: any[], id: string) => {
    const entity = entities.find((e) => e.id === id);
    return entity?.name || entity?.code || "Unknown";
  };

  const getColorForSubject = (subjectId: string) => {
    const colors = [
      "bg-blue-100 border-blue-300 text-blue-800",
      "bg-green-100 border-green-300 text-green-800",
      "bg-purple-100 border-purple-300 text-purple-800",
      "bg-orange-100 border-orange-300 text-orange-800",
      "bg-pink-100 border-pink-300 text-pink-800",
      "bg-teal-100 border-teal-300 text-teal-800",
    ];
    const hash = subjectId
      .split("")
      .reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return colors[hash % colors.length];
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-gray-800 flex items-center gap-3">
          <Clock className="text-blue-600" size={24} />
          Generated Timetable
        </h3>
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <span className="flex items-center gap-1">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            Optimization Score: {result.score}%
          </span>
          <span>
            Classroom Utilization:{" "}
            {result.utilizationStats.classroomUtilization}%
          </span>
        </div>
      </div>

      {batches.map((batch) => (
        <div key={batch.id} className="mb-8">
          <h4 className="text-lg font-medium text-gray-700 mb-4 p-3 bg-gray-50 rounded-lg">
            {batch.name} - {batch.department} ({batch.shift} shift)
          </h4>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-200 rounded-lg">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border border-gray-200 p-3 text-left font-medium text-gray-700 min-w-24">
                    Time / Day
                  </th>
                  {days.map((day) => (
                    <th
                      key={day}
                      className="border border-gray-200 p-3 text-center font-medium text-gray-700 min-w-40"
                    >
                      {day}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {timeSlots.map((timeSlot) => (
                  <tr key={timeSlot}>
                    <td className="border border-gray-200 p-3 bg-gray-50 font-medium text-gray-600 text-sm">
                      {timeSlot}
                    </td>
                    {days.map((day) => {
                      const slot = getSlotInfo(day, timeSlot, batch.id);
                      return (
                        <td
                          key={`${day}-${timeSlot}`}
                          className="border border-gray-200 p-2 min-h-20"
                        >
                          {slot ? (
                            <div
                              className={`p-3 rounded-lg border-2 ${getColorForSubject(
                                slot.subjectId
                              )}`}
                            >
                              <div className="font-medium text-sm mb-1">
                                {getEntityName(subjects, slot.subjectId)}
                              </div>
                              <div className="space-y-1">
                                <div className="flex items-center gap-1 text-xs">
                                  <User size={12} />
                                  <span>
                                    {getEntityName(faculties, slot.facultyId)}
                                  </span>
                                </div>
                                <div className="flex items-center gap-1 text-xs">
                                  <MapPin size={12} />
                                  <span>
                                    {getEntityName(
                                      classrooms,
                                      slot.classroomId
                                    )}
                                  </span>
                                </div>
                              </div>
                            </div>
                          ) : (
                            <div className="h-16 flex items-center justify-center text-gray-400 text-xs">
                              Free
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}

      {result.conflicts.length > 0 && (
        <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <h4 className="font-medium text-red-800 mb-2">Conflicts Detected:</h4>
          <ul className="text-red-700 text-sm space-y-1">
            {result.conflicts.map((conflict, index) => (
              <li key={index}>• {conflict}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
