import { NextResponse } from 'next/server';
import { supabase, supabaseAdmin } from '@/lib/supabase/client';
import { generateTicketCode } from '@/lib/supabase/client';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // 1. التحقق من توفر التذاكر
    const { data: existingBookings, error: countError } = await supabase
      .from('salamiya_bookings')
      .select('number_of_tickets')
      .eq('movie_id', body.movie_id)
      .eq('showtime', body.showtime)
      .eq('status', 'confirmed');
    
    if (countError) throw countError;
    
    const totalBooked = existingBookings?.reduce((sum, b) => sum + b.number_of_tickets, 0) || 0;
    const maxTickets = 100;
    
    if (totalBooked + body.number_of_tickets > maxTickets) {
      return NextResponse.json(
        { success: false, error: 'عذراً، التذاكر لهذا العرض نفدت' },
        { status: 400 }
      );
    }
    
    // 2. توليد كود تذكرة فريد
    const ticketCode = await generateTicketCode();
    
    // 3. توليد أرقام المقاعد (مثال: A1, A2, A3...)
    const seatNumbers = [];
    const rows = ['A', 'B', 'C', 'D', 'E'];
    let seatCount = 0;
    for (let row of rows) {
      for (let seat = 1; seat <= 20; seat++) {
        if (seatCount < body.number_of_tickets) {
          seatNumbers.push(`${row}${seat}`);
          seatCount++;
        }
      }
    }
    
    // 4. حساب السعر الإجمالي
    const ticketPrice = 50; // 50 ريال للتذكرة
    const totalAmount = body.number_of_tickets * ticketPrice;
    
    // 5. إنشاء الحجز
    const { data: booking, error: bookingError } = await supabase
      .from('salamiya_bookings')
      .insert([{
        movie_id: body.movie_id,
        movie_title_en: body.movie_title_en,
        movie_title_ar: body.movie_title_ar,
        customer_name: body.customer_name,
        customer_email: body.customer_email,
        customer_phone: body.customer_phone,
        number_of_tickets: body.number_of_tickets,
        showtime: body.showtime,
        booking_date: new Date().toISOString(),
        status: 'confirmed',
        payment_status: body.payment_method === 'cash' ? 'pending' : 'paid',
        payment_method: body.payment_method,
        ticket_code: ticketCode,
        total_amount: totalAmount
      }])
      .select()
      .single();
    
    if (bookingError) throw bookingError;
    
    // 6. إنشاء سجل التذاكر
    const { data: ticket, error: ticketError } = await supabase
      .from('salamiya_tickets')
      .insert([{
        booking_id: booking.id,
        ticket_code: ticketCode,
        seat_numbers: seatNumbers,
        is_used: false
      }])
      .select()
      .single();
    
    if (ticketError) throw ticketError;
    
    // 7. هنا يمكن إضافة نظام الدفع (Stripe/PayPal)
    // مؤقتاً: نعتبر الدفع ناجح
    
    return NextResponse.json({ 
      success: true, 
      data: {
        booking,
        ticket: {
          code: ticketCode,
          seatNumbers,
          totalAmount
        }
      }
    }, { status: 201 });
    
  } catch (error) {
    console.error('Error creating booking:', error);
    return NextResponse.json(
      { success: false, error: 'فشل في إنشاء الحجز' },
      { status: 500 }
    );
  }
}