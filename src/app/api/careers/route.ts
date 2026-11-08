import { NextRequest, NextResponse } from 'next/server';
import { careerFormSchema } from '@/lib/validation';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const dataToValidate = {
      ...body,
      experience: body.experience || 'Not specified',
    };

    const result = careerFormSchema.safeParse(dataToValidate);

    if (!result.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    console.log('Career application:', result.data);

    return NextResponse.json({ success: true, message: 'Application received' });
  } catch (error) {
    console.error('Career form error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
