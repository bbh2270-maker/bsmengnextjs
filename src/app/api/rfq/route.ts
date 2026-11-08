import { NextRequest, NextResponse } from 'next/server';
import { rfqFormSchema } from '@/lib/validation';
import { saveQuoteSubmission } from '@/lib/supabase';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const dataToValidate = {
      ...body,
      workersNeeded: body.workersNeeded || 'Not specified',
      projectDuration: body.projectDuration || 'Not specified',
      projectLocation: body.projectLocation || 'Not specified',
      startDate: body.startDate || 'Not specified',
      industry: body.industry || 'Not specified',
    };

    const result = rfqFormSchema.safeParse(dataToValidate);

    if (!result.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const {
      name,
      email,
      phone,
      company,
      serviceRequired,
      industry,
      workersNeeded,
      projectDuration,
      projectLocation,
      startDate,
      details,
    } = result.data;

    // Save to Supabase (or fallback gracefully to local mode)
    const dbResult = await saveQuoteSubmission({
      name,
      email,
      phone,
      company,
      serviceType: serviceRequired,
      serviceRequired,
      industry,
      workersNeeded,
      projectDuration,
      projectLocation,
      startDate,
      scopeDescription: details || 'No additional details provided',
      details,
      fileUrls: body.fileUrls || [],
    });

    return NextResponse.json({
      success: true,
      message: 'Quote request received. Our team will contact you within 24 hours.',
      mode: dbResult.mode,
    });
  } catch (error) {
    console.error('RFQ form submission error:', error);
    return NextResponse.json(
      { error: 'Internal server error. Please try again later.' },
      { status: 500 }
    );
  }
}
