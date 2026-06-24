// @ts-ignore;
import React, { useState } from 'react';
// @ts-ignore;
import { ArrowLeft, CheckCircle2, Heart, Users, User, Mail, MessageSquare, Send, PartyPopper } from 'lucide-react';
// @ts-ignore;
import { useToast } from '@/components/ui';

export default function RSVP(props) {
  const {
    $w
  } = props;
  const {
    toast
  } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    attending: '',
    guests: '1',
    message: ''
  });
  const navigateBack = () => {
    if ($w?.utils?.navigateBack) {
      $w.utils.navigateBack();
    }
  };
  const handleSubmit = async e => {
    e.preventDefault();
    if (!formData.name.trim()) {
      toast({
        title: '请填写姓名',
        variant: 'destructive'
      });
      return;
    }
    if (!formData.attending) {
      toast({
        title: '请选择是否出席',
        variant: 'destructive'
      });
      return;
    }
    try {
      // 如果有云函数，调用云函数保存数据
      if ($w?.cloud?.callFunction) {
        await $w.cloud.callFunction({
          name: 'rsvpSubmit',
          data: formData
        });
      }
      setSubmitted(true);
      toast({
        title: '提交成功！感谢您的回复'
      });
    } catch (error) {
      toast({
        title: '提交失败，请稍后重试',
        variant: 'destructive'
      });
    }
  };
  if (submitted) {
    return <div className="min-h-screen bg-[#FDFBF8] flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 rounded-full bg-[#B69871]/10 flex items-center justify-center mx-auto mb-8">
            <PartyPopper size={40} className="text-[#B69871]" />
          </div>
          <h2 className="font-serif text-3xl md:text-4xl mb-4">感谢您的回复！</h2>
          <p className="text-[#6B6B6B] mb-8 leading-relaxed">
            {formData.attending === 'yes' ? '我们期待与您在厦门相见，一起分享这份喜悦。' : '虽然您无法到场，但我们依然感激您的祝福。'}
          </p>
          <button onClick={navigateBack} className="px-8 py-4 bg-[#1A1A1A] text-white rounded-full hover:bg-[#B69871] transition-colors text-sm tracking-wider">
            返回首页
          </button>
        </div>
      </div>;
  }
  return <div className="min-h-screen bg-[#FDFBF8] text-[#1A1A1A]">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#FDFBF8]/90 backdrop-blur-xl border-b border-[rgba(182,152,113,0.1)]">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <button onClick={navigateBack} className="flex items-center gap-2 text-[#6B6B6B] hover:text-[#B69871] transition-colors">
            <ArrowLeft size={20} />
            <span className="text-sm">返回</span>
          </button>
          <h1 className="font-serif text-xl">出席确认</h1>
          <div className="w-16" />
        </div>
      </header>

      <main className="max-w-xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <span className="font-mono text-xs tracking-widest uppercase text-[#B69871] mb-4 block">RSVP</span>
          <h2 className="font-serif text-3xl md:text-4xl mb-4">确认您的出席</h2>
          <p className="text-[#6B6B6B] text-sm">
            请在 2026 年 8 月 20 日前回复，以便我们更好地安排座位。
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium mb-2 flex items-center gap-2">
              <User size={16} className="text-[#B69871]" />
              您的姓名 *
            </label>
            <input type="text" value={formData.name} onChange={e => setFormData({
            ...formData,
            name: e.target.value
          })} placeholder="请输入您的姓名" className="w-full px-4 py-3 rounded-2xl border border-[rgba(182,152,113,0.2)] bg-white/50 focus:outline-none focus:border-[#B69871] transition-colors text-sm" />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium mb-2 flex items-center gap-2">
              <Mail size={16} className="text-[#B69871]" />
              电子邮箱
            </label>
            <input type="email" value={formData.email} onChange={e => setFormData({
            ...formData,
            email: e.target.value
          })} placeholder="用于接收婚礼详情更新" className="w-full px-4 py-3 rounded-2xl border border-[rgba(182,152,113,0.2)] bg-white/50 focus:outline-none focus:border-[#B69871] transition-colors text-sm" />
          </div>

          {/* Attending */}
          <div>
            <label className="block text-sm font-medium mb-3 flex items-center gap-2">
              <Heart size={16} className="text-[#B69871]" />
              是否出席 *
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button type="button" onClick={() => setFormData({
              ...formData,
              attending: 'yes'
            })} className={`p-4 rounded-2xl border text-center transition-all ${formData.attending === 'yes' ? 'border-[#B69871] bg-[#B69871]/5' : 'border-[rgba(182,152,113,0.2)] hover:border-[#B69871]/50'}`}>
                <CheckCircle2 size={24} className={`mx-auto mb-2 ${formData.attending === 'yes' ? 'text-[#B69871]' : 'text-[#9A9A9A]'}`} />
                <span className="text-sm">乐意出席</span>
              </button>
              <button type="button" onClick={() => setFormData({
              ...formData,
              attending: 'no'
            })} className={`p-4 rounded-2xl border text-center transition-all ${formData.attending === 'no' ? 'border-[#B69871] bg-[#B69871]/5' : 'border-[rgba(182,152,113,0.2)] hover:border-[#B69871]/50'}`}>
                <Heart size={24} className={`mx-auto mb-2 ${formData.attending === 'no' ? 'text-[#B69871]' : 'text-[#9A9A9A]'}`} />
                <span className="text-sm">无法出席</span>
              </button>
            </div>
          </div>

          {/* Number of guests */}
          {formData.attending === 'yes' && <div className="animate-fadeIn">
              <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                <Users size={16} className="text-[#B69871]" />
                出席人数
              </label>
              <select value={formData.guests} onChange={e => setFormData({
            ...formData,
            guests: e.target.value
          })} className="w-full px-4 py-3 rounded-2xl border border-[rgba(182,152,113,0.2)] bg-white/50 focus:outline-none focus:border-[#B69871] transition-colors text-sm appearance-none">
                <option value="1">1 人</option>
                <option value="2">2 人</option>
                <option value="3">3 人</option>
                <option value="4">4 人</option>
              </select>
            </div>}

          {/* Message */}
          <div>
            <label className="block text-sm font-medium mb-2 flex items-center gap-2">
              <MessageSquare size={16} className="text-[#B69871]" />
              留言祝福
            </label>
            <textarea value={formData.message} onChange={e => setFormData({
            ...formData,
            message: e.target.value
          })} placeholder="写下您对新人想说的话..." rows={4} className="w-full px-4 py-3 rounded-2xl border border-[rgba(182,152,113,0.2)] bg-white/50 focus:outline-none focus:border-[#B69871] transition-colors text-sm resize-none" />
          </div>

          {/* Submit */}
          <button type="submit" className="w-full py-4 bg-[#1A1A1A] text-white rounded-full hover:bg-[#B69871] transition-colors duration-300 flex items-center justify-center gap-2 text-sm tracking-wider">
            <Send size={16} />
            提交回复
          </button>
        </form>

        {/* Contact info */}
        <div className="mt-12 pt-8 border-t border-[rgba(182,152,113,0.1)] text-center">
          <p className="text-xs text-[#9A9A9A] mb-2">如有任何问题，请联系我们</p>
          <p className="font-mono text-sm text-[#6B6B6B]">wedding@chen-lin.love</p>
        </div>
      </main>
    </div>;
}