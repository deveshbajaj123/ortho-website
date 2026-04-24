import shoulderPre from '../assets/shoulder-pre.png'
import shoulderPost from '../assets/shoulder-post.png'
import tumourImg from '../assets/tumour.png'

export default function AchievementsCases() {
  return (
    <section id="achievements" style={{ scrollMarginTop: '80px' }} className="py-20 bg-blue-50">
      <div className="container mx-auto px-6 lg:px-10">
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-blue-700 bg-white shadow-sm px-4 py-2 rounded-full mb-4">
            Clinical Achievements
          </span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900">
            Complex Cases.{' '}
            <span className="text-blue-700">Perfected Results.</span>
          </h2>
        </div>

        <div className="space-y-20">
          {/* Case 1: Shoulder Dislocation */}
          <div className="flex flex-col lg:flex-row items-center gap-10">
            <div className="lg:w-1/2 w-full space-y-4">
              {/* Before / After side by side */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="rounded-2xl overflow-hidden shadow-md border border-red-100 bg-white">
                    <img
                      src={shoulderPre}
                      alt="Pre-operative Shoulder"
                      className="w-full object-cover"
                    />
                  </div>
                  <div className="text-center">
                    <span className="text-xs font-bold text-red-600 bg-red-50 px-3 py-1 rounded-full">Pre-Op Shoulder</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="rounded-2xl overflow-hidden shadow-md border border-green-100 bg-white">
                    <img
                      src={shoulderPost}
                      alt="Post-operative Shoulder"
                      className="w-full object-cover"
                    />
                  </div>
                  <div className="text-center">
                    <span className="text-xs font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full">Post-Op Shoulder</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 space-y-5">
              <span className="inline-block bg-blue-100 text-blue-800 text-xs font-bold px-4 py-2 rounded-full uppercase tracking-wide">
                Trauma & Orthopaedics
              </span>
              <h3 className="text-2xl font-extrabold text-gray-900">
                Recurrent Anterior Shoulder Dislocation
              </h3>
              <p className="text-gray-500 leading-relaxed">
                Patient presented with persistent shoulder instability and recurrent dislocations compounded by a glenoid fracture. Dr. Pravesh successfully performed a modified Boytchev procedure to stabilize the joint safely, preventing further dislocations and allowing the patient to regain full strength.
              </p>
              <div className="flex items-center gap-3 bg-green-50 rounded-xl px-5 py-4 border border-green-100">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="text-green-800 font-bold text-sm">Stable Joint Restored</p>
                  <p className="text-green-600 text-xs">Zero recurrences post-surgery</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-xl p-4 text-center border border-gray-100 shadow-sm">
                  <div className="text-lg font-bold text-gray-900">Boytchev</div>
                  <div className="text-xs text-gray-500">Modified Procedure</div>
                </div>
                <div className="bg-white rounded-xl p-4 text-center border border-gray-100 shadow-sm">
                  <div className="text-lg font-bold text-gray-900">Stabilized</div>
                  <div className="text-xs text-gray-500">Glenoid Fixation</div>
                </div>
              </div>
            </div>
          </div>

          {/* Case 2: Bone Tumor */}
          <div className="flex flex-col lg:flex-row-reverse items-center gap-10">
            <div className="lg:w-1/2 w-full">
              <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 bg-white">
                <img
                  src={tumourImg}
                  alt="Rare case of tumour"
                  className="w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:w-1/2 space-y-5">
              <span className="inline-block bg-teal-100 text-teal-800 text-xs font-bold px-4 py-2 rounded-full uppercase tracking-wide">
                Bone Oncology
              </span>
              <h3 className="text-2xl font-extrabold text-gray-900">
                Giant Cell Tumor Olecranon Management
              </h3>
              <p className="text-gray-500 leading-relaxed">
                Successful treatment of a rare Giant Cell Tumor located at the olecranon. The advanced procedure involved extended curettage followed by filling the resultant defect with an autograft, preventing recurrence and ensuring complete functional restoration of the limb.
              </p>
              <div className="flex items-center gap-3 bg-green-50 rounded-xl px-5 py-4 border border-green-100">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="text-green-800 font-bold text-sm">Successful Eradication · Functional Limb</p>
                  <p className="text-green-600 text-xs">Excellent healing and defect reconstruction</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-xl p-4 text-center border border-gray-100 shadow-sm">
                  <div className="text-lg font-bold text-gray-900">Extended</div>
                  <div className="text-xs text-gray-500">Curettage</div>
                </div>
                <div className="bg-white rounded-xl p-4 text-center border border-gray-100 shadow-sm">
                  <div className="text-lg font-bold text-gray-900">Autograft</div>
                  <div className="text-xs text-gray-500">Bone Substitute</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
