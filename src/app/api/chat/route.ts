import { NextRequest, NextResponse } from 'next/server';
import { answerFollowUp } from '../../../lib/gemini';
import { Car } from '../../../types/car';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { question, cars } = body;

    if (!question || typeof question !== 'string' || question.trim() === '') {
      return NextResponse.json(
        { error: 'Question is required and must be a valid string.' },
        { status: 400 }
      )
    }

    if (!cars || !Array.isArray(cars) || cars.length === 0) {
      return NextResponse.json(
        { error: 'A list of recommended cars is required for context.' },
        { status: 400 }
      );
    }

    const response = await answerFollowUp(question, cars);
    return NextResponse.json({ response });
  } catch (error: any) {
    console.error('Error in API /api/chat:', error);
    return NextResponse.json(
      { error: error.message || 'An unexpected error occurred in the chat assistant.' },
      { status: 500 }
    );
  }
}
