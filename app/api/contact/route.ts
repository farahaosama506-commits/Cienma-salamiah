import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase/client';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // التحقق من صحة البيانات
    if (!body.name || !body.email || !body.message) {
      return NextResponse.json(
        { success: false, error: 'جميع الحقول المطلوبة يجب تعبئتها' },
        { status: 400 }
      );
    }
    
    const { error } = await supabase
      .from('salamiya_contact_messages')
      .insert([{
        name: body.name,
        email: body.email,
        phone: body.phone || null,
        message: body.message,
        created_at: new Date().toISOString(),
        is_read: false
      }]);
    
    if (error) throw error;
    
    return NextResponse.json({ 
      success: true, 
      message: 'تم إرسال رسالتك بنجاح' 
    });
  } catch (error) {
    console.error('Error sending message:', error);
    return NextResponse.json(
      { success: false, error: 'فشل في إرسال الرسالة' },
      { status: 500 }
    );
  }
}