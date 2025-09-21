import { Sentence } from '../../common/models';
import { SentenceResponseType } from './sentence.dto';

export const mapToResponseDto = (sentence: Sentence): SentenceResponseType => ({
  text: sentence.text,
});
