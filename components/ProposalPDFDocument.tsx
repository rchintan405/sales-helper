// ProposalPDFDocument.tsx
// NOTE: @react-pdf/renderer was removed (incompatible with React 19 + Node 18).
// PDF generation is now handled server-side via pdfmake in:
//   app/api/proposals/[id]/pdf/route.ts

export interface ProposalPDFProps {
  proposal: {
    id: string;
    prompt: string;
    shortInfo: string;
    expectedBudget?: string;
    timeline?: string;
    clientTier: string;
    devApproach: string;
    pricingModel: string;
    modules?: {
      aiResponse?: string;
      proposal?: string;
      questions?: string[];
      shortInfo?: string;
      expectedBudget?: string;
      timeline?: string;
      clientName?: string;
    };
    createdAt: string;
  };
  settings?: {
    companyName?: string;
    companyEmail?: string;
    website?: string;
    phone?: string;
    userName?: string;
    primaryColor?: string;
  } | null;
}
