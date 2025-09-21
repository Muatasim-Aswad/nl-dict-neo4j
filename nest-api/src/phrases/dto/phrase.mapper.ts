import { Phrase } from '../../common/models';
import { PhraseResponseType } from './phrase.dto';

export const mapToResponseDto = (phrase: Phrase): PhraseResponseType => ({
  text: phrase.text,
});
