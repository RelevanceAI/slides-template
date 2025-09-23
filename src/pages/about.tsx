import React from 'react';

export default function CurrentProblemSlide() {
  return (
    <div className="w-screen h-screen bg-slate-900 flex items-center justify-center p-16">
      <div className="max-w-7xl mx-auto grid grid-cols-2 gap-16 items-center">
        
        {/* Left Side - Content */}
        <div className="space-y-8">
          <h1 className="text-6xl font-bold text-slate-50 leading-tight">
            The Manager Architecture
            <span className="block text-red-400 mt-2">Problem</span>
          </h1>
          
          <div className="w-24 h-1 bg-red-400" />
          
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="w-3 h-3 bg-red-400 rounded-full mt-2 flex-shrink-0" />
              <div>
                <h3 className="text-2xl font-semibold text-slate-200 mb-2">Communication Bottlenecks</h3>
                <p className="text-xl text-slate-400">All agent communication must flow through a central manager, creating delays and single points of failure</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <div className="w-3 h-3 bg-red-400 rounded-full mt-2 flex-shrink-0" />
              <div>
                <h3 className="text-2xl font-semibold text-slate-200 mb-2">Context Loss</h3>
                <p className="text-xl text-slate-400">Agents lose critical context when handovers happen through intermediary managers</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <div className="w-3 h-3 bg-red-400 rounded-full mt-2 flex-shrink-0" />
              <div>
                <h3 className="text-2xl font-semibold text-slate-200 mb-2">Limited Visibility</h3>
                <p className="text-xl text-slate-400">Agents can't see the full conversation history or understand the complete workflow</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <div className="w-3 h-3 bg-red-400 rounded-full mt-2 flex-shrink-0" />
              <div>
                <h3 className="text-2xl font-semibold text-slate-200 mb-2">Rigid Handovers</h3>
                <p className="text-xl text-slate-400">Predetermined handover paths prevent dynamic collaboration and optimal task routing</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Right Side - Image */}
        <div className="flex justify-center">
          <div className="relative">
            <img 
              src="https://userdata-1e3042.stack.tryrelevance.com/files/temp/9c8afc76-6a36-4eb1-9b26-226728878cf6.png"
              alt="Hierarchical manager architecture with bottlenecks"
              className="w-full max-w-lg rounded-lg shadow-2xl"
            />
            <div className="absolute -top-4 -right-4 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xl font-bold">!</span>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}